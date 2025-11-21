import type { NextFunction, Request, Response } from "express";
import { CommentRepository, PostRepository, UserRepository } from "../../Database/index.js";
import { Conflict, NotFound, REACTION, reactionProvider, type IUser } from "../../Utilities/index.js";
import type { CreateComment_DTO, UpdateComment_DTO } from "./comment_DTO.js";
import { CommentFactoryService } from "./index.js";
import type { HydratedDocument, ObjectId } from "mongoose";
import type { UpdatePost_DTO } from "../Post/post_DTO.js";


class CommentServices
{
    private commentRepository = new CommentRepository();
    private postRepository = new PostRepository();
    private commentFactoryService = new CommentFactoryService();
    private userRepository = new UserRepository();

    constructor() {};

    createComment = async (req: Request, res: Response, next: NextFunction) =>
    {
        console.log(req.url);
        
        const {postId, id} = req.params;
        const comment_DTO: CreateComment_DTO = req.body;
        console.log(postId, id);
        
        const postExists = await this.postRepository.postExists(postId!);
        console.log(postExists);
        
        if(!postExists)
            throw new NotFound("Post Not found");
        let commentExists: any;
        if(id)
        {
            commentExists = await this.commentRepository.commentExists(id);
            if(!commentExists)
                throw new NotFound("Comment Not Found");
        }

        const comment = this.commentFactoryService.createComment(comment_DTO, req.user as HydratedDocument<IUser>, postId as unknown as ObjectId, id as unknown as ObjectId);
        const newComment = await this.commentRepository.createComment(comment);

        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});
        return res.status(201).json({Message: "Comment Added Successfully", AccessToken: req.headers.access_token, comment: newComment});
    };

    addReaction = async (req: Request, res: Response, next: NextFunction) =>
    {
        const commentId = req.params.id as unknown as string;
        const reaction: REACTION = req.body.reaction;
        const user = req.user as HydratedDocument<IUser>;
                console.log(user);
        const commentExists = await this.commentRepository.commentExists(commentId);
        if(!commentExists)
            throw new NotFound("Comment Not found");
        
        await reactionProvider(this.commentRepository, commentExists, user, reaction);

        await this.userRepository.updateUser(user, {lastActive: new Date()});
        return res.status(201).json({Message: "Reaction Updated", AccessToken: req.headers.access_token});
    };

    getComment = async (req: Request, res: Response, next: NextFunction) =>
    {
        const commentId = req.params.id as unknown as string;

        const comment = await this.commentRepository.findbyID(commentId, 
            {}, 
            { populate: [{path: "userId", select: "fullname firstName lastName"},
                {path: "reactions", select: "reaction"},
                {path: "replies", select: "_id userId content reactions"}
            ]
            });

        if(!comment)
            throw new NotFound("Comment Not found");

        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({AccessToken: req.headers.access_token, Comment: comment});

    };

    updateComment = async (req: Request, res: Response, next: NextFunction) =>
    {
        const {id} = req.params;
        const user = req.user as HydratedDocument<IUser>;
        const userId = user._id;
        const updatedContent : UpdateComment_DTO = req.body;

        const commentExists = await this.commentRepository.commentExists(id!);
        if(!commentExists)
            throw new NotFound("Comment Not found");
        
        if(commentExists.userId.toString() != userId.toString())
            throw new Conflict ("Not Authorized to Update this Comment");

        await this.commentRepository.updateComment(id! , req.user as HydratedDocument<IUser>, updatedContent.content);
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({Message: "comment Updated" ,AccessToken: req.headers.access_token});
    };

    softDeleteComment = async (req: Request, res: Response, next: NextFunction) =>
    {
        const {id} = req.params;
        const userId = req.user!._id.toString();
        const commentExists = await this.commentRepository.commentExists(id!);
        if(!commentExists)
            throw new NotFound("Comment Not found");
        const postExists = await this.postRepository.postExists(commentExists.postId as unknown as string);
        if(!postExists)
            throw new NotFound("Post Not found");
        const postUserId = postExists.userId.toString();
        const commentUserId = commentExists.userId.toString();
        console.log(userId, commentUserId, postUserId);
        
        if(userId != postUserId || userId != commentUserId)
            throw new Conflict ("Not Authorized to Delete this Comment");

        await this.commentRepository.softDeleteOne({_id: id}, {deletedAt: new Date()});
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({Message: "Comment Deleted" ,AccessToken: req.headers.access_token});
    };

    deleteComment = async (req: Request, res: Response, next: NextFunction) =>
    {
        const {id} = req.params;
        const userId = req.user!._id.toString();
        const commentExists = await this.commentRepository.commentExists(id!);
        if(!commentExists)
            throw new NotFound("Comment Not found");
        const postExists = await this.postRepository.postExists(commentExists.postId as unknown as string);
        if(!postExists)
            throw new NotFound("Post Not found");
        const postUserId = postExists.userId.toString();
        const commentUserId = commentExists.userId.toString();
        console.log(userId, commentUserId, postUserId);
        
        if(userId != postUserId || userId != commentUserId)
            throw new Conflict ("Not Authorized to Delete this Comment");

        await this.commentRepository.deleteComment(id! , req.user as HydratedDocument<IUser>);
        await this.userRepository.updateUser(req.user!, {lastActive: new Date()});

        return res.status(200).json({Message: "Comment Deleted" ,AccessToken: req.headers.access_token});
    };    

};

export default new CommentServices