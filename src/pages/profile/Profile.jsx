import { useState, useEffect } from "react"
import { useParams } from "react-router"
import { getProfileById } from "../../services/profileService"
import "../../styles/SigninPage.css";

function Profile() {
    const [profile, setProfile] = useState(null)
    const { profileId } = useParams()

    async function loadProfile() {
        const response = await getProfileById(profileId)
        setProfile(response)
    }

    useEffect(() => {
        loadProfile()
    }, [])

    return (
        <div>
            <h1>hi</h1>
            {profile ?
                <>
                    <p>{profile.fullName}</p>
                </>
                : null}
        </div>
    )
}

export default Profile