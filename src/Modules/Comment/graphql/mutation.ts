import { GraphQLID, GraphQLString } from "graphql";
import { CommentType } from "../../../Utilities/Types/graphqlTypes.js";
import { CommentRepository } from "../../../Database/index.js";
import { NotFound, Conflict } from "../../../Utilities/index.js";

export const commentMutation = {
  createComment: {
    type: CommentType,
    args: {
      postId: { type: GraphQLID },
      content: { type: GraphQLString },
    },
    resolve: async (parent, args, context) => {
      const user = context.user;
      if (!user) throw new Error("User not found");

      const repo = new CommentRepository();

      const commentData = {
        content: args.content,
        postId: args.postId,
        parentId: args.parentId,
        userId: user._id,
      };

      let newComment = await repo.createComment(commentData);

      newComment = await repo.findbyID(
        newComment._id,
        {},
        { populate: [{ path: "userId" }, { path: "postId" }, { path: "parentId" }] }
      );

      return newComment;
    },
  },

  updateComment: {
    type: CommentType,
    args: {
      id: { type: GraphQLID },
      content: { type: GraphQLString },
    },
    resolve: async (parent, args, context) => {
      const user = context.user;
      if (!user) throw new Error("User not found");

      const repo = new CommentRepository();
      const comment = await repo.commentExists(args.id);
      if (!comment) throw new NotFound("Comment not found");

      if (comment.userId.toString() !== user._id.toString()) {
        throw new Conflict("Not Authorized to Update this Comment");
      }

      await repo.updateComment(args.id, user, args.content);

      return await repo.findbyID(
        args.id,
        {},
        { populate: [{ path: "userId" }, { path: "replies" }, { path: "postId" }, { path: "parentId" }] }
      );
    },
  },
};
