import { useState, useEffect } from "react";
import { getPostById, UpdatePost, getAllInterests } from "../services/postService";
import "../styles/CreatePostDialog.css";

function EditPostDialog({ postId, onClose }) {

    const [formData, setFormData] = useState({
        content: "",
        image: "",
        interest: []
    });

    const [interests, setInterests] = useState([]);
    const [existingImage, setExistingImage] = useState("");

    async function loadPost() {
        const response = await getPostById(postId);

        setFormData({
            content: response.content,
            image: response.image || "",
            interest: response.interest.map(interest => interest._id)
        });
          setExistingImage(response.image);
    }

    async function loadInterests() {
        const response = await getAllInterests();
        setInterests(response);
    }

    useEffect(() => {
        loadPost();
        loadInterests();
    }, [postId]);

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
                interest: formData.interest.filter(id => id !== interestId)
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

        await UpdatePost(postId, data);

        onClose();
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
                        <h1>Edit Post</h1>
                        <p>Make changes to your post.</p>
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

                    <label htmlFor="content">
                        What's on your mind?
                    </label>

                    <textarea
                        name="content"
                        id="content"
                        value={formData.content}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="image">
                        Upload Image <span>(optional)</span>
                    </label>

                    {existingImage && (
                    <img
                   src={existingImage}
                  alt="Current post image"
                  className="existing-post-image"
                   />
                     )}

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

                        <button
                            type="button"
                            className="cancel-post-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="submit-post-button"
                        >
                            Save Changes
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default EditPostDialog;