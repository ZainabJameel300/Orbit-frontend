import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { follow, getFollowersCount, getFollowingCount, unfollow } from "../../services/profileService"
import FollowNavigation from "../../components/FollowNavigation"
import FollowListSkeleton from "../../components/FollowListSkeleton"
import { useAuth } from "../../context/AuthContext"
import "../../styles/ProfilePage.css";

function FollowerRow({ oneProfile, isFollowing, currentUserId }) {
    const [isFollowed, setIsFollowed] = useState(isFollowing)
    const [error, setError] = useState("")
    const follower = oneProfile.user

    useEffect(() => {
        setIsFollowed(isFollowing)
    }, [isFollowing])

    async function handleFollow() {
        try {
            if (isFollowed) {
                await unfollow(follower._id)
            } else {
                await follow(follower._id)
            }
            setIsFollowed(!isFollowed)
            setError("")
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update follow status")
        }
    }

    return (
        <div className="following-row">
            <Link to={`/profile/${follower._id}`} className="following-person">
                <img className="following-avatar" src={follower.profileImage} alt="" />
                <div className="following-details">
                    <p className="following-name">{follower.fullName}</p>
                    <p className="following-username">@{follower.username}</p>
                </div>
            </Link>
            {!isFollowed && currentUserId !== String(follower._id) && (
                <button className="button" onClick={handleFollow}>Follow</button>
            )}
            {isFollowed && currentUserId !== String(follower._id) && (
                <button className="button" id="follow" onClick={handleFollow}>Unfollow</button>
            )}
            {error && <p role="alert">{error}</p>}
        </div>
    )
}

function Followers() {
    const [profiles, setProfiles] = useState([])
    const [followingIds, setFollowingIds] = useState([])
    const [followingCount, setFollowingCount] = useState(0)
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const { profileId } = useParams()
    const { user } = useAuth()

    useEffect(() => {
        async function loadProfiles() {
            setIsLoading(true)
            setError("")
            try {
                const [followers, profileFollowing, viewerFollowing] = await Promise.all([
                    getFollowersCount(profileId),
                    getFollowingCount(profileId),
                    user?._id ? getFollowingCount(user._id) : Promise.resolve([])
                ])
                setProfiles(followers)
                setFollowingCount(profileFollowing.length)
                setFollowingIds(viewerFollowing.map((record) =>
                    String(record.following?._id ?? record.following)
                ))
                setError("")
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load followers")
            } finally {
                setIsLoading(false)
            }
        }

        if (profileId) {
            loadProfiles()
        } else {
            setIsLoading(false)
        }
    }, [profileId, user?._id])

    return (
        <>
            <FollowNavigation
                profileId={profileId}
                activeTab="followers"
                followersCount={profiles.length}
                followingCount={followingCount}
            />
            <div className="profile-follow-list">
                {isLoading ? (
                    <FollowListSkeleton label="followers" />
                ) : (
                    <>
                        {error && <p role="alert">{error}</p>}
                        {profiles.map((oneProfile) => (
                            <FollowerRow
                                key={oneProfile._id}
                                oneProfile={oneProfile}
                                isFollowing={followingIds.includes(String(oneProfile.user._id))}
                                currentUserId={String(user?._id ?? "")}
                            />
                        ))}
                    </>
                )}
            </div>
        </>
    )
}

export default Followers
