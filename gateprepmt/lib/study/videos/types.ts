export type VideoDomainId =
  | "physical-metallurgy"
  | "phase-transformations"
  | "thermodynamics"
  | "transport-phenomena"
  | "extractive-metallurgy"
  | "mechanical-manufacturing";

export interface VideoLecture {
  index: number;
  videoId: string;
  title: string;
  duration: string;
}

export interface VideoModule {
  id: string;
  title: string;
  lectures: VideoLecture[];
}

export interface VideoCourseMeta {
  slug: string;
  domainId: VideoDomainId;
  domainLabel: string;
  subjectKey: string;
  title: string;
  instructor: string;
  institute: string;
  channel: string;
  playlistId: string;
  overview: string;
  lectureCount: number;
  totalDurationLabel: string;
}

export interface VideoCourse extends VideoCourseMeta {
  modules: VideoModule[];
}
