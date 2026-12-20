const { GraphQLServer } = require('graphql-yoga')

const typeDefs = `
  type Query {
    hello(name: String): String
  }
`

const resolvers = {
  Query: {
    hello: (_, args) => {
      const name = args.name && args.name.trim()
      return `Hello ${name || 'World'}!`
    },
  },
}

const server = new GraphQLServer({ typeDefs, resolvers })
server.start(
  {
    port: 4000,
    endpoint: '/',
    playground: '/',
    tracing: { mode: 'enabled' },
    cors: {
      origin: 'http://localhost:3000',
    },
    defaultPlaygroundQuery: `query GetHello($name: String) {
  hello(name: $name)
}`,
  },
  () => console.log(`Server is running at http://localhost:4000`),
)
