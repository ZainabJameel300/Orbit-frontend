import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { follow, getFollowersCount, getFollowingCount, unfollow } from "../../services/profileService"
import FollowNavigation from "../../components/FollowNavigation"
import FollowListSkeleton from "../../components/FollowListSkeleton"
import "../../styles/ProfilePage.css";

function FollowingRow({ oneProfile }) {
    const [isFollowed, setIsFollowed] = useState(true)
    const [error, setError] = useState("")
    const followedProfile = oneProfile.following

    async function handleFollow() {
        try {
            if (isFollowed) {
                await unfollow(followedProfile._id)
            } else {
                await follow(followedProfile._id)
            }
            setIsFollowed(!isFollowed)
            setError("")
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update follow status")
        }
    }

    return (
        <div className="following-row">
            <Link
                className="following-person"
                to={`/profile/${followedProfile._id}`}
            >
                <img
                    className="following-avatar"
                    src={followedProfile.profileImage}
                    alt=""
                />
                <div className="following-details">
                    <p className="following-name">{followedProfile.fullName}</p>
                    <p className="following-username">@{followedProfile.username}</p>
                </div>
            </Link>
            <button
                className="button"
                id={isFollowed ? "follow" : undefined}
                onClick={handleFollow}
            >
                {isFollowed ? "Unfollow" : "Follow"}
            </button>
            {error && <p role="alert">{error}</p>}
        </div>
    )
}

function Follow() {
    const [profiles, setProfiles] = useState([])
    const [followersCount, setFollowersCount] = useState(0)
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const { profileId } = useParams()

    useEffect(() => {
        async function loadProfiles() {
            setIsLoading(true)
            setError("")
            try {
                const [following, followers] = await Promise.all([
                    getFollowingCount(profileId),
                    getFollowersCount(profileId)
                ])
                setProfiles(following)
                setFollowersCount(followers.length)
                setError("")
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load profiles")
            } finally {
                setIsLoading(false)
            }
        }

        if (profileId) {
            loadProfiles()
        } else {
            setIsLoading(false)
        }
    }, [profileId])

    return (
        <>
            <FollowNavigation
                profileId={profileId}
                activeTab="following"
                followersCount={followersCount}
                followingCount={profiles.length}
            />
            <div className="profile-follow-list">
                {isLoading ? (
                    <FollowListSkeleton label="following" />
                ) : (
                    <>
                        {error && <p role="alert">{error}</p>}
                        {profiles.map((oneProfile) => (
                            <FollowingRow key={oneProfile._id} oneProfile={oneProfile} />
                        ))}
                    </>
                )}
            </div>
        </>
    )
}

export default Follow
