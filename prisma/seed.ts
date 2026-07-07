import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const posts = [
{
title:"Introduction to Artificial Intelligence",
content:"Artificial intelligence allows computers to learn from data and solve complex problems using machine learning models."
},
{
title:"Machine Learning Fundamentals",
content:"Machine learning uses algorithms and statistical models to allow systems to improve from experience."
},
{
title:"Deep Learning Networks",
content:"Deep learning uses neural networks to process images text and large amounts of information."
},
{
title:"Backend Development with Node.js",
content:"Backend systems handle APIs databases authentication and server side application logic."
},
{
title:"REST API Design",
content:"REST APIs allow applications to communicate through HTTP requests and structured responses."
},
{
title:"PostgreSQL Database Guide",
content:"PostgreSQL is a relational database used for storing structured application data."
},
{
title:"Database Indexing",
content:"Database indexes improve query performance by allowing faster data retrieval."
},
{
title:"Cloud Computing Basics",
content:"Cloud computing provides scalable infrastructure through remote servers and services."
},
{
title:"Docker Containers",
content:"Docker packages applications into containers that run consistently across environments."
},
{
title:"Cyber Security Principles",
content:"Cyber security protects systems networks and data from unauthorized access."
},
{
title:"Authentication Systems",
content:"Authentication verifies user identity using passwords tokens and security protocols."
},
{
title:"Software Architecture",
content:"Software architecture defines how different components communicate inside applications."
},
{
title:"Clean Code Practices",
content:"Clean code improves readability maintainability and software quality."
},
{
title:"Git Version Control",
content:"Git helps developers track changes collaborate and manage source code."
},
{
title:"Artificial Intelligence Agents",
content:"AI agents use models tools and workflows to complete tasks automatically."
},
{
title:"Large Language Models",
content:"Large language models understand and generate human language using neural networks."
},
{
title:"Vector Databases",
content:"Vector databases store embeddings and enable semantic similarity search."
},
{
title:"Retrieval Augmented Generation",
content:"RAG combines language models with external knowledge retrieval."
},
{
title:"Prompt Engineering",
content:"Prompt engineering improves AI responses by designing better instructions."
},
{
title:"Software Testing",
content:"Testing ensures software works correctly and prevents failures."
},
{
title:"Frontend Development",
content:"Frontend development focuses on creating user interfaces for applications."
},
{
title:"React Applications",
content:"React is a JavaScript library for building interactive user interfaces."
},
{
title:"API Security",
content:"API security protects endpoints from attacks and unauthorized usage."
},
{
title:"Microservices Architecture",
content:"Microservices divide applications into independent services."
},
{
title:"System Design",
content:"System design focuses on building scalable reliable software systems."
},
{
title:"Performance Optimization",
content:"Performance optimization improves speed efficiency and resource usage."
},
{
title:"Data Engineering",
content:"Data engineering manages pipelines storage and processing of information."
},
{
title:"Natural Language Processing",
content:"NLP allows computers to understand and process human language."
},
{
title:"Recommendation Systems",
content:"Recommendation systems suggest relevant content using machine learning techniques."
},
{
title:"Automation Workflows",
content:"Automation workflows connect services and execute tasks without manual work."
}
];

async function main(){

await prisma.post.deleteMany();

await prisma.post.createMany({
data: posts
});

console.log("30 posts inserted");

}

main()
.then(()=>{
console.log("Seed completed");
})
.catch(console.error)
.finally(()=>prisma.$disconnect());
