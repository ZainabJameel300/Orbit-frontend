import { SkeletonWrapper } from "react-skeletonify"
import "react-skeletonify/dist/index.css"

function FollowListSkeleton({ label }) {
    return (
        <SkeletonWrapper loading={true}>
            <div className="follow-list-skeleton" role="status" aria-label={`Loading ${label}`}>
                {[1, 2, 3].map((row) => (
                    <div className="following-row" key={row} aria-hidden="true">
                        <div className="following-person">
                            <div className="following-avatar" />
                            <div className="following-details">
                                <p className="following-name">Loading profile</p>
                                <p className="following-username">@loading</p>
                            </div>
                        </div>
                        <div className="following-button">Loading</div>
                    </div>
                ))}
            </div>
        </SkeletonWrapper>
    )
}

export default FollowListSkeleton
