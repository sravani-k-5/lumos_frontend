import { useEffect, useState } from "react";
import Comment from "../components/Comment";
import CommentForm from "../components/CommentForm";
const POST_ID ="66c9a4d4e0f5b23a91d8b123";

function buildTree(comments) {
  const map = {};
  const roots = [];

  comments.forEach(c => {
    map[c._id] = { ...c, replies: [] };
  });

  comments.forEach(c => {
    if (c.parentCommentId) {
      map[c.parentCommentId]?.replies.push(map[c._id]);
    } else {
      roots.push(map[c._id]);
    }
  });

  return roots;
}

function PostPage() {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [replyTo, setReplyTo] = useState(null);

  const loadData = async () => {
    const postRes = await fetch(
      `http://localhost:5000/api/posts/${POST_ID}`
    );
    setPost(await postRes.json());

    const commentRes = await fetch(
      `http://localhost:5000/api/comments/${POST_ID}`
    );
    const data = await commentRes.json();
    setComments(buildTree(data));
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
      <h2>{post?.title}</h2>
      <p>{post?.content}</p>

      <h3>Comments</h3>

      <CommentForm
        postId={POST_ID}
        parentId={replyTo}
        refresh={loadData}
        clearReply={() => setReplyTo(null)}
      />

      {comments.map(c => (
        <Comment
          key={c._id}
          comment={c}
          onReply={setReplyTo}
        />
      ))}
    </div>
  );
}

export default PostPage;
