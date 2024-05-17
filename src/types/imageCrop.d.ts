// react-native-image-crop-picker
// [react-native-image-crop-picker](https://github.com/ivpusic/react-native-image-crop-picker)
declare module ImageCrop {
  type IOSSmartAlbumType =
    | 'PhotoStream'
    | 'Generic'
    | 'Panoramas'
    | 'Videos'
    | 'Favorites'
    | 'Timelapses'
    | 'AllHidden'
    | 'RecentlyAdded'
    | 'Bursts'
    | 'SlomoVideos'
    | 'UserLibrary'
    | 'SelfPortraits'
    | 'Screenshots'
    | 'DepthEffect'
    | 'LivePhotos'
    | 'Animated'
    | 'LongExposures';
  interface ImageCropRequest {
    cropping?: boolean;
    width?: number;
    height?: number;
    multiple?: boolean;
    includeBase64?: boolean;
    includeExif?: boolean;
    limitImageSize?: number;
    mediaType?: 'photo' | 'video';
    freeStyleCropEnabled?: boolean;
    crooperToolbarTitle?: string;
    croopterCircleOverlay?: boolean;
    useFrontCamera?: boolean;
    compressImageMaxWidth?: number;
    compressImageMaxHeight?: number;
    compressImageQuality?: number;
  }
  interface ImageCropRequestIOS extends ImageCropRequest {
    // ios only
    writeTempFile?: boolean;
    avoidEmptySpaceAroundImage?: boolean;
    minFiles?: number;
    maxFiles?: number;
    waitAnimationEnd?: boolean;
    smartAlbums?: IOSSmartAlbumType[];
    compressVideoPreset?: 'Passthrough' | 'MediumQuality' | 'HighestQuality';
    loadingLabelText?: string;
    cropperChooseText?: string;
    cropperChooseColor?: string;
    cropperCancelText?: string;
    cropperCancelColor?: string;
    crooperRoteButtonsHidden?: boolean;
  }
  interface ImageCropRequestAndroid extends ImageCropRequest {
    // android only
    cropperActiveWidgetColor?: string;
    showCropGuidelines?: boolean;
    showCropFrame?: boolean;
    hideBottomControls?: boolean;
    enableRotationGesture?: boolean;
    disabledCropperColorSetters?: boolean;
    cropperActiveWidgetColor?: string;
    cropperStatusBarColor?: string;
    cropperTollbarColor?: string;
  }
  interface ImageCropResponse {
    path: string;
    width: number;
    height: number;
    mime: string;
    size: number;
    modificationDate: string;
    // base64
    data: string;
    // video
    duration?: number;
    // ios only
    localIdentifier?: string;
    sourceURL?: string;
    filename?: string;
    creationDate?: string;
  }
}
