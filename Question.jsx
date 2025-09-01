import React from "react";

function Question() {
    return (
        <div>
            <div>
                <label>Title</label>
                <input
                    type="text"
                    placeholder="Start your question with how, what, why, etc."
                    style={{ width: "91%", margin: "5px" }}
                />
            </div>
            <br />
            <div>
                <label>Describe your problem</label>
                <textarea
                    rows="5"
                    placeholder="Describe problem"
                    style={{ width: "96%", margin: "5px" }}
                ></textarea>
            </div>
            <br />
            <div>
                <label>Tags</label>
                <input
                    type="text"
                    placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"
                    style={{ width: "90%", margin: "5px" }}
                />
            </div>
            <br />
            <div style={{display:'flex', justifyContent:'flex-end'}}>
                <button style={{padding:'5px 50px'}}>Post</button>
            </div>
        </div>
    );
}

export default Question;
