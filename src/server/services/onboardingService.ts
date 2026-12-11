import { createClient } from "@/server/db/server";
import {
  RESERVED_SLUGS,
  normalizeUsername,
  validateUsername,
} from "@/lib/authValidation";
import { isSafeHttpUrl } from "@/lib/format";
import type { OnboardingPayload } from "@/server/validators/onboarding";
import { ROUTES } from "@/constants/routes";

export async function completeUserOnboarding(payload: OnboardingPayload) {
  const supabase = await createClient();

  // 1. Verify authenticated session
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      status: 401,
      body: { error: "Unauthorized: Please authenticate first." },
    };
  }

  const {
    username,
    displayName,
    bio,
    category,
    keywords,
    socialLinks,
    storeItems,
  } = payload;

  const cleanUsername = normalizeUsername(username);

  // 2. Validate handle syntax and reserved namespaces
  const usernameValidationError = validateUsername(cleanUsername);
  if (usernameValidationError) {
    return {
      status: 400,
      body: { error: usernameValidationError },
    };
  }

  if (RESERVED_SLUGS.has(cleanUsername)) {
    return {
      status: 400,
      body: { error: "This handle is reserved. Please choose another." },
    };
  }

  // 3. Validate URL protocols in social and store items to prevent javascript: or data: vectors
  const hasUnsafeSocialUrl = socialLinks.some(
    (link) => link.url && !isSafeHttpUrl(link.url),
  );
  const hasUnsafeStoreUrl = storeItems.some(
    (item) => item.url && !isSafeHttpUrl(item.url),
  );

  if (hasUnsafeSocialUrl || hasUnsafeStoreUrl) {
    return {
      status: 400,
      body: {
        error: "Invalid URL detected. URLs must use http or https protocols.",
      },
    };
  }

  // 4. Verify username isn't already taken by another account
  const { data: existingProfile, error: existingProfileError } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", cleanUsername)
    .neq("id", user.id)
    .maybeSingle();

  if (!existingProfileError && existingProfile) {
    return {
      status: 409,
      body: { error: "This handle is already taken by another user." },
    };
  }

  // 5. Persist profile record (with fallback if schema lacks extra columns)
  const fullProfileData: Record<string, unknown> = {
    id: user.id,
    email: user.email,
    username: cleanUsername,
    display_name: displayName || cleanUsername,
    bio: bio || "",
    category: category || "General",
    keywords: keywords || [],
    social_links: socialLinks || [],
    store_items: storeItems || [],
    onboarding_completed: true,
    updated_at: new Date().toISOString(),
  };

  let { error: profileError } = await supabase
    .from("profiles")
    .upsert(fullProfileData, { onConflict: "id" });

  // Fallback if profiles table hasn't added extended columns yet
  if (profileError && profileError.message?.includes("schema cache")) {
    const basicProfileData: Record<string, unknown> = {
      id: user.id,
      email: user.email,
      username: cleanUsername,
      display_name: displayName || cleanUsername,
      bio: bio || "",
      updated_at: new Date().toISOString(),
    };

    const fallbackResult = await supabase
      .from("profiles")
      .upsert(basicProfileData, { onConflict: "id" });
    profileError = fallbackResult.error;
  }

  if (profileError) {
    console.error("Error saving profile data:", profileError);
    return {
      status: 500,
      body: { error: `Database error: ${profileError.message}` },
    };
  }

  // 6. Keep Supabase Auth user metadata synchronized
  const { error: updateAuthError } = await supabase.auth.updateUser({
    data: {
      username: cleanUsername,
      full_name: displayName || cleanUsername,
      bio: bio || "",
      category: category || "General",
      keywords: keywords || [],
      social_links: socialLinks || [],
      store_items: storeItems || [],
      onboarding_completed: true,
    },
  });

  if (updateAuthError) {
    console.warn("Warning updating user metadata:", updateAuthError.message);
  }

  return {
    status: 200,
    body: {
      success: true,
      redirect: ROUTES.dashboard.root,
      message: "Onboarding completed successfully",
    },
  };
}
