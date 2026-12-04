import type { CSSProperties, ReactNode } from 'react';
import type {
  AvatarBorder,
  HeaderLayout,
} from '../../types';
import type { ThemePalette } from '../previewPalettes';

export interface SharedHeaderRenderProps {
  username: string;
  activeName: string;
  initial: string;
  bio: string;
  bioTrimmed: string;
  avatarUrl?: string | null;
  avatarImgStyle: CSSProperties;
  avatarDimClass: string;
  avatarRadiusClass: string;
  avatarBorder: AvatarBorder;
  avatarBorderStyle: CSSProperties;
  headerLayout: HeaderLayout;
  frameShape: 'arch' | 'squircle' | 'capsule' | 'seal' | 'prism';
  headerBannerColor: string;
  showHandle: boolean;
  showAvatar: boolean;
  titleStyle: 'text' | 'logo';
  titleLogoUrl: string | null;
  altTitleFont: boolean;
  customTitleColor?: string;
  palette: ThemePalette;
  bgTop: string;
  textColor: string;
  isLightBg: boolean;
  fullBleedTop: string;
  fullBleedSide: string;
  titleNode: ReactNode;
  detailsBlock: ReactNode;
}
