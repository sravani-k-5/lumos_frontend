import { useState } from "react";

function CommentForm({ postId, parentId, refresh, clearReply }) {
  const [text, setText] = useState("");

  const submitComment = async () => {
    if (!text) return;

    await fetch("http://localhost:5000/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        postId,
        parentCommentId: parentId,
        text
      })
    });

    setText("");
    clearReply();
    refresh();
  };

  return (
    <div className="comment-form">
      {parentId && <p>Replying to a comment</p>}
      <textarea
        rows="3"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button onClick={submitComment}>Post Comment</button>
    </div>
  );
}

export default CommentForm;
