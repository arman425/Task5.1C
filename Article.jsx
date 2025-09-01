import React from "react";

function Article() {
    return (
        <div>
            <div>
                <label>Title</label>
                <input type="text" 
                placeholder="Enter a title" 
                style={{ width: "90%", margin: "5px" }} />
            </div>
            <br />
            <div>
                <label>Abstract</label>
                <textarea rows="3" 
                placeholder="Enter a 1-abstract paragraph" 
                style={{ width: "95%", margin: "5px" }}></textarea>
            </div>
            <br />
            <div>
                <label>Article text</label>
                <textarea rows="5" 
                placeholder="Enter article" 
                style={{ width: "95%", margin: "5px" }}></textarea>
            </div>
            <br />
            <div>
                <label>Tags</label>
                <input type="text" 
                placeholder="Please add up to 3 tags to describe what your article is about e.g., Java" 
                style={{ width: "90%", margin: "5px" }} />
            </div>
            <br />
            <div style={{display:'flex', justifyContent:'flex-end'}}>
                <button style={{padding:'5px 50px'}}>Post</button>
            </div>
        </div>
    );
}

export default Article;