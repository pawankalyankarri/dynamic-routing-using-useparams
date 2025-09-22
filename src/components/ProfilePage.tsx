import { useParams } from "react-router-dom"

const ProfilePage = () => {
    let param = useParams<{id:string}>()
    console.log(param)
    return(
        <div>profile page {param.id}</div>
    )
}
export default ProfilePage