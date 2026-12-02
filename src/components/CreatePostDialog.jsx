import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { createPost, getAllInterests } from "../services/postService";
import "../styles/CreatePostDialog.css"

function CreatePostDialog({ onClose }) {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        content: "",
        image: "",
        interest: []
    });

    const [interests, setInterests] = useState([]);

    async function loadInterests() {
        try {
            const response = await getAllInterests();
            setInterests(response);
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        loadInterests();
    }, []);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }
    function handleImage(event) {
    setFormData({
        ...formData,
        image: event.target.files[0]
    });
}

    function handleInterest(interestId) {
        if (formData.interest.includes(interestId)) {
            setFormData({
                ...formData,
                interest: formData.interest.filter(
                    id => id !== interestId
                )
            });
        } else {
            setFormData({
                ...formData,
                interest: [...formData.interest, interestId]
            });
        }
    }

    async function handleSubmit(event) {
    event.preventDefault();

    try {
        const data = new FormData();

        data.append("content", formData.content);

        if (formData.image) {
            data.append("image", formData.image);
        }

        formData.interest.forEach((interestId) => {
            data.append("interest[]", interestId);
        });

        await createPost(data);

        navigate("/");
        window.location.reload();

    } catch (err) {
        console.log(err);
    }
}

    return (
        <div className="create-post-overlay" onClick={onClose}>

            <div 
                className="create-post-container"
                onClick={(event) => event.stopPropagation()}
            >

                <div className="create-post-header">
                    <div>
                        <h1>Create a post</h1>
                        <p>Share something with your community.</p>
                    </div>

                    <button
                        type="button"
                        className="close-dialog-button"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="content">What's on your mind?</label>

                    <textarea
                        name="content"
                        id="content"
                        placeholder="Write something..."
                        value={formData.content}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="image">Upload Image <span>(optional)</span></label>

                    <input
                        type="file"
                        name="image"
                        id="image"
                        accept="image/*"
                        onChange={handleImage}
                    />

                    <label>Choose your interests</label>

                    <div className="interests-container">
                        {interests.map((oneInterest) => {

                            const isSelected = formData.interest.includes(
                                oneInterest._id
                            );

                            return (
                                <button
                                    type="button"
                                    key={oneInterest._id}
                                    className={`interest-pill ${isSelected ? "selected" : ""}`}
                                    onClick={() => handleInterest(oneInterest._id)}
                                >
                                    {oneInterest.name}
                                    <span>{isSelected ? "✓" : "+"}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="create-post-footer">
                        <button type="button" className="cancel-post-button" onClick={onClose}>
                            Cancel
                        </button>

                        <button type="submit" className="submit-post-button">
                            Create Post
                        </button>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default CreatePostDialog;