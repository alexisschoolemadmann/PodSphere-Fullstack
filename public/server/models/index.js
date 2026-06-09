import mongoose from 'mongoose';

const { Schema } = mongoose;

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  profilePicture: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model('User', UserSchema);

const PublishedPodcastSchema = new Schema({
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
    duration: { type: String, default: "45:00" },
    publishedDate: { type: Date, required: true },
    highlights: [{
      startTime: { type: Number, required: true },
      endTime: { type: Number, required: true },
      transcriptClip: { type: String, required: true },
    }]
  }]
});

export const PublishedPodcast = mongoose.model('PublishedPodcast', PublishedPodcastSchema);

const UserLibrarySchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  favoritePodcasts: [{ type: Schema.Types.ObjectId, ref: 'PublishedPodcast' }],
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

export const UserLibrary = mongoose.model('UserLibrary', UserLibrarySchema);

const PlaylistSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { type: String },
  podcasts: [{ type: Schema.Types.ObjectId, ref: 'PublishedPodcast' }],
  createdAt: { type: Date, default: Date.now }
});

export const Playlist = mongoose.model('Playlist', PlaylistSchema);

const ReviewSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  podcastId: { type: Schema.Types.ObjectId, ref: 'PublishedPodcast', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  reviewText: { type: String },
  createdAt: { type: Date, default: Date.now }
});

ReviewSchema.index({ userId: 1, podcastId: 1 }, { unique: true });

export const Review = mongoose.model('Review', ReviewSchema);
