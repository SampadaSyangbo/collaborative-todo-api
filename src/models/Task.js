const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot be longer than 100 characters'],
    },
    description: { type: String },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
    toJSON: {
      // show "id" instead of MongoDB's "_id"
      virtuals: true,
      versionKey: false,
      transform: (doc, ret) => {
        delete ret._id;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Task', taskSchema);
