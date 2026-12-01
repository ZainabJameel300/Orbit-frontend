import { useState, useEffect } from "react"
import { useParams } from "react-router"
import { getFollowingCount } from "../../services/profileService"

import "../../styles/ProfilePage.css";

function Follow() {
    const [profile, setprofile] = useState([])

    const { profileId } = useParams()

    async function loadProfile() {
        const response = await getFollowingCount(profileId)
        setprofile(response)
    }


    useEffect(() => {
        loadProfile()
    }, [])


    return (
        <div style={{ margin: "1em" }}>
            <div>
                <h1 style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 400, fontStyle: "normal", fontSize: "38px", lineHeight: "120%", letterSpacing: "0%", color: "#371B17", marginBottom: "-0.8" }}>Messages</h1>
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontStyle: "normal", fontSize: "12px", lineHeight: "150%", letterSpacing: "0%", color: "#5A3028", margin: "auto" }}>A LITTLE CLOSER, ONE MESSAGE AT A TIME.</p>

                {profile ?
                    <>
                        {profile.map((oneProfile) =>
                            <div className="following-row" key={oneProfile._id}>
                                <div className="following-person">
                                    <img
                                        className="following-avatar"
                                        src={oneProfile.following.profileImage}
                                        alt=""
                                    ></img>
                                    <div className="following-details">
                                        <p className="following-name">{oneProfile.following.fullName}</p>
                                        <p className="following-username">@{oneProfile.following.username}</p>
                                    </div>
                                </div>
                                <button className="following-button">Following</button>
                            </div>
                        )}
                    </>
                    : null}
            </div>
            <div>

            </div>
        </div>
    )
}

export default Follow    