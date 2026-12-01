import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { getFollowingCount } from "../../services/profileService"


import "../../styles/ProfilePage.css";
import React from 'react'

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
                            <div key={oneProfile._id}>
                                <div>
                                    <div>
                                        <img src={oneProfile.following.profileImage}></img>
                                    </div>
                                    <div>
                                        <p>{oneProfile.following.fullName}</p>
                                        <p>{oneProfile.following.username}</p>
                                        
                                    </div>
                                </div>
                                <div>

                                </div>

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