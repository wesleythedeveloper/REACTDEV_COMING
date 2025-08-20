import profilePic from './assets/IMG-20250403-WA0012.jpg'
function Card(){
 return(
    <div className="card">
        <img className="card-image"src={profilePic} alt="profile picture"></img>
        <h2 className="card-title">Wizkid</h2>
        <p className="card-text">I code and learn</p>
    </div>
 );
}
export default Card