import { SettingsSection } from "@/features/settings/components/SettingsPrimitives";
import { FileManagerTable } from "@/features/settings/components/FileManagerTable";
import { FileUploadZone } from "@/features/settings/components/FileUploadZone";
import { StorageUsageBar } from "@/features/settings/components/StorageUsageBar";

export default function FileManagerSettingsPage() {
  return (
    <div className="space-y-5">
      <SettingsSection
        title="File Manager"
        description="Gated PDFs (max 10 MB) served via 15-min signed URLs. Linked to your Gated PDF blocks."
        action={
          <label className="cursor-pointer rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover">
            Upload PDF
            {/* Hidden input Ã¢â‚¬â€ real upload handled by FileUploadZone */}
          </label>
        }
      >
        <FileUploadZone />
        <FileManagerTable files={[]} />
        <StorageUsageBar usedMb={0} limitMb={100} />
      </SettingsSection>
    </div>
  );
}
