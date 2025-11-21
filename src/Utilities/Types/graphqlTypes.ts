import { GraphQLID, GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";

export const UserType = new GraphQLObjectType({
    name: 'User',
    fields: {
        _id: { type: GraphQLID },
        email: { type: GraphQLString },
        fullName: { type: GraphQLString },
        firstName: { type: GraphQLString },
        lastName: { type: GraphQLString }
    }
});

export const PostType = new GraphQLObjectType({
    name: "Post",
    fields: {
        _id: { type: GraphQLID },
        content: { type: GraphQLString },
        userId: { type: UserType }, 
        createdAt: { type: GraphQLString },
        updatedAt: { type: GraphQLString },
    },
});

export const CommentType = new GraphQLObjectType({
  name: "Comment",
  fields: ()=> ({
    _id: { type: GraphQLID },
    content: { type: GraphQLString },
    userId: { type: UserType },
    postId: { type: PostType },
    parentId: { type: CommentType },
    replies: { type: new GraphQLList(CommentType) },
  }),
});
