import React from "react";

function Button({ postType, setPostType }) {
  return (
    <div>
      <span style={{ marginRight: "10px" }}>Select Post Type:</span>
      <label>
        <input
          type="radio"
          value="question"
          checked={postType === "question"}
          onChange={() => setPostType("question")}
        />
        Question
      </label>

      <label style={{ marginLeft: "20px" }}>
        <input
          type="radio"
          value="article"
          checked={postType === "article"}
          onChange={() => setPostType("article")}
        />
        Article
      </label>
    </div>
  );
}

export default Button;
