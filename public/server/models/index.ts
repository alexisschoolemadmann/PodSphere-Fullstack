import mongoose, { Schema, Document } from 'mongoose';

// ----------------------------------------------------
// Users Schema
// ----------------------------------------------------
export interface IUser extends Document {
  email: string;
  passwordHash: string;
  profilePicture?: string;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  profilePicture: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model<IUser>('User', UserSchema);

// ----------------------------------------------------
// Published Content Schema (Read-Optimized Document Store)
// ----------------------------------------------------
export interface IPublishedEpisode {
  originalEditorId: string;
  title: string;
  audioUrl: string;
  publishedDate: Date;
  highlights: {
    startTime: number;
    endTime: number;
    transcriptClip: string;
  }[];
}

export interface IPublishedPodcast extends Document {
  originalEditorId: string; // ID from Editor System
  title: string;
  summary: string;
  coverUrl: string;
  author: string;
  tags: string[];
  isFeatured: boolean;
  episodes: IPublishedEpisode[];
}

const PublishedPodcastSchema: Schema = new Schema({
  originalEditorId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  summary: { type: String, required: true },
  coverUrl: { type: String, required: true },
  author: { type: String, required: true },
  tags: [{ type: String }],
  isFeatured: { type: Boolean, default: false },
  episodes: [{
    originalEditorId: { type: String, required: true },
    title: { type: String, required: true },
    audioUrl: { type: String, required: true },
    publishedDate: { type: Date, required: true },
    highlights: [{
      startTime: { type: Number, required: true },
      endTime: { type: Number, required: true },
      transcriptClip: { type: String, required: true },
    }]
  }]
});

export const PublishedPodcast = mongoose.model<IPublishedPodcast>('PublishedPodcast', PublishedPodcastSchema);

// ----------------------------------------------------
// User Library Schema (Saved Podcasts, Episodes, History)
// ----------------------------------------------------
export interface IUserLibrary extends Document {
  userId: mongoose.Types.ObjectId;
  savedPodcasts: mongoose.Types.ObjectId[]; // Refs to PublishedPodcast
  savedEpisodes: { podcastId: mongoose.Types.ObjectId, episodeId: string }[];
  listeningHistory: {
    podcastId: mongoose.Types.ObjectId;
    episodeId: string;
    progressSeconds: number;
    lastListenedAt: Date;
  }[];
}

const UserLibrarySchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  savedPodcasts: [{ type: Schema.Types.ObjectId, ref: 'PublishedPodcast' }],
  savedEpisodes: [{
    podcastId: { type: Schema.Types.ObjectId, ref: 'PublishedPodcast' },
    episodeId: { type: String }
  }],
  listeningHistory: [{
    podcastId: { type: Schema.Types.ObjectId, ref: 'PublishedPodcast' },
    episodeId: { type: String },
    progressSeconds: { type: Number, default: 0 },
    lastListenedAt: { type: Date, default: Date.now }
  }]
});

export const UserLibrary = mongoose.model<IUserLibrary>('UserLibrary', UserLibrarySchema);

// ----------------------------------------------------
// Reviews & Ratings Schema
// ----------------------------------------------------
export interface IReview extends Document {
  userId: mongoose.Types.ObjectId;
  podcastId: mongoose.Types.ObjectId;
  rating: number;
  reviewText?: string;
  createdAt: Date;
}

const ReviewSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  podcastId: { type: Schema.Types.ObjectId, ref: 'PublishedPodcast', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  reviewText: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// Enforce one review per user per podcast
ReviewSchema.index({ userId: 1, podcastId: 1 }, { unique: true });

export const Review = mongoose.model<IReview>('Review', ReviewSchema);
