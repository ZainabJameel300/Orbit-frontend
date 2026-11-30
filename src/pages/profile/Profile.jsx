import { useState, useEffect } from "react"
import { useParams } from "react-router"
import { updateProfile, getFollowersCount, getFollowingCount, getProfileById } from "../../services/profileService"
import "../../styles/ProfilePage.css";
import { useAuth } from "../../context/AuthContext"
import { Link } from "react-router";


function Profile() {
    const [profile, setProfile] = useState(null)
    const [follwing, setfollwing] = useState(0)
    const [follwers, setfollwers] = useState(0)
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        bio: '',
        profileImage: '',
        coverImage: '',
        interests: []

    });
    const { user } = useAuth()

    function handleChange(event) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const response = await updateProfile(user._id, formData);
        navigate(`/profile/${user._id}`);
    }

    const { profileId } = useParams()

    async function loadProfile() {
        const response = await getProfileById(profileId)
        const follw = await getFollowingCount(profileId)
        const follwer = await getFollowersCount(profileId)
        setProfile(response)
        setFormData((currentFormData) => ({
            ...currentFormData,
            fullName: response.fullName ?? '',
            profileImage: response.profileImage ?? '',
        }))
        setfollwing(follw)
        setfollwers(follwer)
    }


    useEffect(() => {
        loadProfile()
    }, [])

    return (
        <div className="profile-page">
            <div className="profile-content">
                {profile ?
                    <>
                        <div className="profile-header">
                            <img className="header-img" src="https://i.pinimg.com/736x/2e/3e/1e/2e3e1e67e7d4ef2071c9aebdaddbc860.jpg" alt="" />
                            <div className="profile-actions">
                                <img className="profile-image" src={profile.profileImage} alt="" />
                                <button className="button">Edit Profile</button>
                            </div>
                        </div>
                        <h1 className="profile-name">{profile.fullName}</h1>
                        <p className="profile-username">@{profile.username}</p>
                        <p className="profile-bio">{profile.bio}</p>
                        <div className="profile-stats">
                            <p className="profile-stat">{follwing.length} following</p>
                            <p className="profile-stat">{follwers.length} followers</p>
                        </div>
                    </>
                    : null}
            </div>
            <div />
            <form className="signin-card" onSubmit={handleSubmit}>
                {error && <p className="signin-error" role="alert">{error}</p>}

                <div>
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        type="email"
                        id="fullName"
                        name="fullName"
                        autoComplete="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="profileImage">Profile Image</label>
                    <input
                        type="profileImage"
                        id="profileImage"
                        name="profileImage"
                        autoComplete="profile-image"
                        value={formData.profileImage}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">Edit Profile</button>
            </form>
        </div>
    )
}

export default Profile