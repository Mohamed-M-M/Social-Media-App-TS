import { GraphQLID, GraphQLList } from "graphql";
import { CommentRepository } from "../../../Database/index.js";
import { NotFound } from "../../../Utilities/index.js";
import { CommentType } from "../../../Utilities/Types/graphqlTypes.js";

export const commentQuery = {
  getComment: {
    type: CommentType,
    args: { id: { type: GraphQLID } },
    resolve: async (parent, args) => {
      const repo = new CommentRepository();
      const comment = await repo.findbyID(
        args.id,
        {},
        { populate: [{ path: "userId" }, { path: "replies" }, { path: "postId" }, { path: "parentId" }] }
      );
      if (!comment) throw new NotFound("Comment not found");
      return comment;
    },
  },

  getComments: {
    type: new GraphQLList(CommentType),
    args: { postId: { type: GraphQLID } },
    resolve: async (parent, args) => {
      const repo = new CommentRepository();
      const comments = await repo.find(
        { postId: args.postId },
        {},
        { populate: [{ path: "userId" }, { path: "replies" }, { path: "postId" }, { path: "parentId" }] }
      );
      console.log(comments);
      
      return comments;
    },
  },
};