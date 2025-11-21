import { GraphQLID, GraphQLList } from "graphql";
import { PostRepository } from "../../../Database/index.js";
import { NotFound } from "../../../Utilities/index.js";
import { GraphQLObjectType } from "graphql";
import { GraphQLString } from "graphql";
import { PostType } from "../../../Utilities/Types/graphqlTypes.js";

export const postQuery = {
  getPost: {
    type: PostType,
    args: {
      id: { type: GraphQLID },
    },
    resolve: async (parent, args) => {
      const postRepository = new PostRepository();
      const postExist = await postRepository.findbyID(
        args.id,
        {},
        { populate: { path: "userId" } }
      );
      if (!postExist) throw new NotFound("Post not found");
      return postExist;
    },
  },
  getPosts: {
    type: new GraphQLList(PostType),
    resolve: async () => {
      const postRepository = new PostRepository();
      const allPosts = await postRepository.find(
        {},
        {},
        { populate: { path: "userId", select: "fullName firstName lastName" } }
      );
      return allPosts;
    },
  },
};
