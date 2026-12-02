import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { updateProfile, getFollowersCount, getFollowingCount, getProfileById, follow, unfollow } from "../../services/profileService"
import "../../styles/ProfilePage.css";
import { useAuth } from "../../context/AuthContext"
import { Link } from "react-router";
import ProfileLikes from "../../components/ProfileLikes";
import ProfilePost from "../../components/profilePost";
import ProfileBookMark from "../../components/ProfileBookMark";
import ProfileContentNavigation from "../../components/ProfileContentNavigation";




function Profile() {
    const navigate = useNavigate()
    const [profile, setProfile] = useState(null)
    const [follwing, setfollwing] = useState(0)
    const [follwers, setfollwers] = useState(0)
    const [error, setError] = useState('');
    const [formToggled, setFormToggled] = useState(false)
    const [isFollowed, setIsFollowed] = useState(false)
    const [follwingCount, setfollwingCount] = useState(null)
    const [follwersCount, setfollwersCount] = useState(null)
    const [activeContent, setActiveContent] = useState("posts")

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
        if (!user?._id) return

        try {
            const response = await updateProfile(user._id, formData);
            setProfile(response)
            setError('')
            setFormToggled(false)
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to update profile')
        }
    }

    async function handleFollow() {
        try {
            if (!isFollowed) {
                await follow(profileId)
                setIsFollowed(true)
            }
            else {
                await unfollow(profileId)
                setIsFollowed(false)
            }

            const [follw, follwer] = await Promise.all([
                getFollowingCount(profileId),
                getFollowersCount(profileId)
            ])

            setfollwingCount(follw.length)
            setfollwersCount(follwer.length)
            setError('')
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to update follow status')
        }
    }



    const { profileId } = useParams()

    async function loadProfile() {
        const response = await getProfileById(profileId)
        if (!response) {
            setError('Profile not found.')
            return
        }

        const follw = await getFollowingCount(profileId)
        const follwer = await getFollowersCount(profileId)
        setProfile(response)
        setFormData((currentFormData) => ({
            ...currentFormData,
            fullName: response.fullName ?? '',
            bio: response.bio ?? '',
            profileImage: response.profileImage ?? '',
            coverImage: response.coverImage ?? '',
        }))
        setfollwing(follw)
        setfollwers(follwer)
        setfollwingCount(follw.length)
        setfollwersCount(follwer.length)
        setIsFollowed(follwer.some((followRecord) => {
            const followerId = followRecord.user?._id ?? followRecord.user
            const followingId = followRecord.following?._id ?? followRecord.following
            return String(followerId) === String(user?._id) &&
                String(followingId) === String(profileId)
        }))
    }


    useEffect(() => {
        loadProfile()
    }, [profileId, user?._id])

    return (
        <div>

            <div className="profile-page">
                <div className="profile-content">
                    {!profile && error && <p role="alert">{error}</p>}
                    {profile ?
                        <>
                            {error && <p role="alert">{error}</p>}
                            <div className="profile-header">
                                <img className="header-img" src={profile.coverImage} alt="" />
                                <div className="profile-actions">
                                    <img className="profile-image" src={profile.profileImage} alt="" />
                                    {user?._id === profileId && (
                                        <button className="button" onClick={() => { setFormToggled(!formToggled) }}>Edit Profile</button>
                                    )}
                                    {!isFollowed && user?._id !== profileId && (
                                        <button className="button" onClick={() => handleFollow()}>Follow</button>
                                    )}
                                    {isFollowed && user?._id !== profileId && (
                                        <button className="button" id="follow" onClick={() => handleFollow()}>UnFollow</button>
                                    )}
                                </div>
                            </div>
                            <h1 className="profile-name">{profile.fullName}</h1>
                            <p className="profile-username">@{profile.username}</p>
                            <p className="profile-bio">{profile.bio}</p>
                            <div className="profile-stats">
                                <Link to={`/profile/${profileId}/following`} style={{ textDecoration: "none" }}>
                                    <p className="profile-stat">{follwingCount} following</p>
                                </Link>
                                <Link to={`/profile/${profileId}/followers`} style={{ textDecoration: "none" }}>
                                    <p className="profile-stat">{follwersCount} followers</p>
                                </Link>
                            </div>


                        </>
                        : null}

                </div>


                <div />




                {formToggled ?
                    <div className="edit-backdrop">
                        <form
                            className="edit-card"
                            onSubmit={handleSubmit}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="edit-profile-title"
                        >
                            {error && <p className="signin-error" role="alert">{error}</p>}

                            <div className="edit-card-header">
                                <h2 id="edit-profile-title">Edit profile</h2>
                                <button
                                    type="button"
                                    className="edit-card-close"
                                    aria-label="Close edit profile form"
                                    onClick={() => setFormToggled(false)}
                                >
                                    &times;
                                </button>
                            </div>

                            <div>
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    type="fullName"
                                    id="fullName"
                                    name="fullName"
                                    autoComplete="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="bio">Bio</label>
                                <input
                                    id="bio"
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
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

                            <div>
                                <label htmlFor="coverImage">Cover Image</label>
                                <input
                                    type="coverImage"
                                    id="coverImage"
                                    name="coverImage"
                                    value={formData.coverImage}
                                    onChange={handleChange}
                                />
                            </div>
                            <button type="submit">Edit Profile</button>
                        </form>
                    </div>
                    : null}
            </div>
            <div />
            <div style={{ margin: "2em" }}>

                <div>
                    <ProfileContentNavigation
                        activeTab={activeContent}
                        onTabChange={setActiveContent}
                    />

                    {activeContent === "posts" && <ProfilePost profileId={profileId} />}
                    {activeContent === "likes" && <ProfileLikes />}
                    {activeContent === "bookmarks" && <ProfileBookMark />}
                </div>
            </div>
        </div>

    )
}

export default Profile