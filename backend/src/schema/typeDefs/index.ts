import { gql } from 'graphql-tag';

const typeDefs = gql`
    scalar Upload

    type Query {
        getUserInfo: String
    }

    type Mutation {
        userLogin: String
    }

    type User {
        id: ID!
        firstname: String
        lastname: String
    }


`;

export default typeDefs;
