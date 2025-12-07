import mongoose, { Schema, Document } from 'mongoose';
import { Design as DesignType, DesignStatus, IssueType, RectangleItem } from '@svg-manager/shared';

// Mongoose Document interface
export interface DesignDocument extends Omit<DesignType, '_id'>, Document {}

// Rectangle Item Schema
const RectangleItemSchema = new Schema<RectangleItem>(
  {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    fill: { type: String, required: true },
    isOutOfBounds: { type: Boolean, default: false },
  },
  { _id: false }
);

// Design Schema
const DesignSchema = new Schema<DesignDocument>(
  {
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'] as DesignStatus[],
      default: 'pending',
      required: true,
    },
    svgWidth: {
      type: Number,
      min: 0,
    },
    svgHeight: {
      type: Number,
      min: 0,
    },
    items: {
      type: [RectangleItemSchema],
      default: [],
    },
    itemsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    coverageRatio: {
      type: Number,
      min: 0,
      max: 1,
    },
    issues: {
      type: [String],
      enum: ['EMPTY', 'OUT_OF_BOUNDS'] as IssueType[],
      default: [],
    },
    rawSvgPath: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
DesignSchema.index({ status: 1, createdAt: -1 });

export const Design = mongoose.model<DesignDocument>('Design', DesignSchema);
