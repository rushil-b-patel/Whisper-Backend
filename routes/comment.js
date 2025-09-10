import express from 'express';
import { addComment, deleteComment, editComment, voteComment } from '../controllers/comment.js';
import { verifyToken } from '../middlewares/authVerifyToken.js';

const router = express.Router();

router.put('/:id', verifyToken, voteComment);
router.post('/:id', verifyToken, addComment);
router.delete('/:id/:commentId', verifyToken, deleteComment);
router.put('/edit/:commentId', verifyToken, editComment);

export default router;
