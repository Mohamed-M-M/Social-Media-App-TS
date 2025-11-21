import { GraphQLID, GraphQLString } from "graphql";
import { PostType } from "../../../Utilities/Types/graphqlTypes.js";
import { PostRepository } from "../../../Database/index.js";
import { Conflict, NotFound } from "../../../Utilities/index.js";
import { authenticateGraphQL } from "../../../Middleware/auth_gql_middleware.js";

export const postMutation = {
  createPost: {
    type: PostType,
    args: {
      content: { type: GraphQLString },
    },
    resolve: async (parent, args, context) => {
      const user = context.user;
      console.log(user);
      
      if (!user) throw new Error("User Not Found");

      const postRepository = new PostRepository();

      const postData = {
        content: args.content,
        userId: user._id,
      };

      let newPost = await postRepository.createPost(postData);

      newPost = await postRepository.findbyID(
        newPost._id,
        {},
        { populate: { path: "userId" } }
      );

      return newPost;
    },
  },

  updatePost: {
    type: PostType,
    args: {
      id: { type: GraphQLID },
      content: { type: GraphQLString },
    },
    resolve: async (parent, args, context) => {
      const user = context.user;
      if (!user) throw new Error("User Not Found");

      const postRepository = new PostRepository();

      const postExists = await postRepository.postExists(args.id);
      if (!postExists) throw new NotFound("Post Not Found");

      if (postExists.userId.toString() !== user._id.toString()) {
        throw new Conflict("Not Authorized to Update this Post");
      }

      await postRepository.updatePost(args.id, user, args.content);

      const updatedPost = await postRepository.findbyID(
        args.id,
        {},
        { populate: { path: "userId", select: "fullname firstName lastName" } }
      );

      return updatedPost;
    },
  },
};
