import { GraphQLObjectType, GraphQLSchema } from "graphql";
import { postQuery } from "./Modules/Post/graphql/query.js";
import { postMutation } from "./Modules/Post/graphql/mutations.js";
import { commentMutation } from "./Modules/Comment/graphql/mutation.js";
import { commentQuery } from "./Modules/Comment/graphql/query.js";

const RootQuery = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    ...postQuery, ...postMutation, ...commentMutation, ...commentQuery
  }
});

export const appSchema = new GraphQLSchema({
  query: RootQuery
});
