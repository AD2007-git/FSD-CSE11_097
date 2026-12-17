import express from "express";
import { buildSchema } from "graphql";
import { graphqlHTTP } from "express-graphql";

const app = express();
const PORT = 4000;

const students = [
  { id: "1", name: "Aditya", course: "B.Tech CSE" },
  { id: "2", name: "Akshat", course: "B.Tech IT" }
];

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    course: String!
  }

  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!): Student
  }
`);

const rootValue = {
  hello: () => "Hello from GraphQL!",
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, course }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      course
    };
    students.push(newStudent);
    return newStudent;
  }
};
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true 
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});