import { type NextFunction, type Request, type Response } from "express";
import { PostRepository, UserRepository } from "../../Database/index.js";
import type { CreatePost_DTO, UpdatePost_DTO } from "./index.js";
import { PostFactoryService } from "./index.js";
import type { HydratedDocument, ObjectId, Schema, Types } from "mongoose";
import type { IReaction, IUser } from "../../Utilities/index.js";
import { Conflict, NotFound } from "../../Utilities//index.js";
import type { REACTION } from "../../Utilities/index.js";
import { reactionProvider } from "../../Utilities/index.js";
import { populate } from "dotenv";

class PostServices
{
    private postRepository = new PostRepository();
    private postFactoryService = new PostFactoryService();
    private userRepository = new UserRepository();
    constructor() {};

    createPost = async (req: Request, res: Response, next: NextFunction) =>
    {
        const post_DTO: CreatePost_DTO = req.body;

        const post = this.postFactoryService.createPost(post_DTO, req.user as HydratedDocument<IUser>);
        
        const newPost = await this.postRepository.createPost(post);
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(201).json({Message: "Post Added Successfully", AccessToken: req.headers.access_token, Post: newPost});
    };

    addReaction = async (req: Request, res: Response, next: NextFunction) =>
    {
        const postId = req.params.id as unknown as string;
        const reaction: REACTION = req.body.reaction;
        const user = req.user as HydratedDocument<IUser>;
        
        const postExists = await this.postRepository.postExists(postId);
        if(!postExists)
            throw new NotFound("Post Not found");

        await reactionProvider(this.postRepository, postExists, user, reaction);
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(201).json({Message: "Reaction Updated", AccessToken: req.headers.access_token});
    };
    getPost = async (req: Request, res: Response, next: NextFunction) =>
    {
        const postId = req.params.id as unknown as string;

        const post = await this.postRepository.findbyID(postId, 
            {}, 
            { populate: [{path: "userId", select: "fullname firstName lastName"},
                {path: "reactions", select: "reaction"},
                {path: "comments", select: "_id userId content reactions", match: {parentId: undefined}}
            ]
            });

        if(!post)
            throw new NotFound("Post Not found");

        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({AccessToken: req.headers.access_token, Post: post});

    };

    softDeletePost = async (req: Request, res: Response, next: NextFunction) =>
    {
        const {id} = req.params;
        const user = req.user as HydratedDocument<IUser>;
        const userId = user._id;
        const postExists = await this.postRepository.postExists(id!);
        if(!postExists)
            throw new NotFound("Post Not found");
        console.log(postExists.userId, user._id);
        
        if(postExists.userId.toString() != userId.toString())
            throw new Conflict ("Not Authorized to Delete this Post");
        
        await this.postRepository.softDeleteOne({_id: id}, {deletedAt: new Date()});
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});
        
        return res.status(200).json({Message: "Post Deleted" ,AccessToken: req.headers.access_token});
    };

    updatePost = async (req: Request, res: Response, next: NextFunction) =>
    {
        const {id} = req.params;
        const user = req.user as HydratedDocument<IUser>;
        const userId = user._id;
        const updatedContent : UpdatePost_DTO = req.body;

        const postExists = await this.postRepository.postExists(id!);
        if(!postExists)
            throw new NotFound("Post Not found");
        
        if(postExists.userId.toString() != userId.toString())
            throw new Conflict ("Not Authorized to Update this Post");

        await this.postRepository.updatePost(id! , req.user as HydratedDocument<IUser>, updatedContent.content);
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({Message: "Post Updated" ,AccessToken: req.headers.access_token});
    };

    deletePost = async (req: Request, res: Response, next: NextFunction) =>
    {
        const {id} = req.params;
        const user = req.user as HydratedDocument<IUser>;
        const userId = user._id;
        const postExists = await this.postRepository.postExists(id!);
        if(!postExists)
            throw new NotFound("Post Not found");
        console.log(postExists.userId, user._id);
        
        if(postExists.userId.toString() != userId.toString())
            throw new Conflict ("Not Authorized to Delete this Post")
        await this.postRepository.deletePost(id! , req.user as HydratedDocument<IUser>);
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({Message: "Post Deleted" ,AccessToken: req.headers.access_token});
    };
}

export default new PostServices;