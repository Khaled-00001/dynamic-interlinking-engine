import { Request, Response } from "express";
import { prisma } from "../database/prisma";

export async function createPost(req: Request, res: Response) {
    try {
        const { title, content } = req.body;

        const post = await prisma.post.create({
            data: {
                title,
                content
            }
        });

        res.json(post);

    } catch (error) {
        res.status(500).json({
            error: "Failed to create post"
        });
    }
}


export async function getPosts(req: Request, res: Response) {
    try {
        const posts = await prisma.post.findMany();

        res.json(posts);

    } catch (error) {
        res.status(500).json({
            error: "Failed to get posts"
        });
    }
}