import React, { useState } from "react";
import Button from "./component/Button";
import Question from "./component/Question";
import Article from "./component/Article";

function App() {
    const [postType, setPostType] = useState("question");

    return (
        <div style={{ width: "600px", margin: "20px", fontFamily: "Arial, sans-serif" }}>
            <h3 style={{background:"Lightgray", paddingLeft:"10px"}}>New Post</h3>

            <Button postType={postType} setPostType={setPostType} />

            <div style={{ marginTop: "20px"}}>
                <h4 style={{background: "Lightgray", paddingLeft: "10px"}}>What do you want to ask or share</h4>
                <p>
                    This section is designed based on the type of the post. 
                    It could be developed by conditional rendering.
                </p>

                <p style={{ color:"red"}}>
                    For post a {postType}, the following section would be appeared.
                </p>

                {postType === "question" && <Question />}
                {postType === "article" && <Article />}

            </div>
        </div>
    );
}

export default App;