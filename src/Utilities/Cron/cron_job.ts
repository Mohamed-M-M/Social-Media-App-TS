import cron from 'node-cron';
import { CommentRepository, PostRepository, UserRepository } from '../../Database/index.js';

const userRepository = new UserRepository();
const postRepository = new PostRepository();
const commentRepository = new CommentRepository();

export async function unverifiedDelete()
{
    let date = new Date();
    date.setDate(date.getDate() - 30);
    
    await userRepository.deleteMany({createdAt: {$lte: date}, isVerified: false});

}

export async function deletePost()
{
    let date = new Date();
    date.setDate(date.getDate() - 7);

    const posts = await postRepository.find({deletedAt: {$lte: date}})
    for (let post of posts)
    {
        await postRepository.findByIdAndDelete(post._id);
        await commentRepository.deleteMany({postId: post._id});
    };
};

export async function deleteComment()
{
    let date = new Date();
    date.setDate(date.getDate() - 7);

    const comments = await commentRepository.find({deletedAt: {$lte: date}})
    for (let comment of comments)
    {
        await commentRepository.deleteOne({_id: comment._id});
    };
};

cron.schedule('0 12 * * *', () => {
    deleteComment();
    deletePost();
    unverifiedDelete();
});