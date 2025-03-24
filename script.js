/* rotates through annoucments on homepage*/
const announcementList = [
    "March 7: Due to a moose union dispute, all roadside salt licks have been temporarily suspended.",
    "March 14: Missoula announces “Bring Your Bear to Work Day.” Participation optional but spiritually encouraged.",
    "March 15: You may now legally duel with fishing rods between 2–4pm on odd-numbered days.",
    "Don't forget the Spring Cow Whispering Festival on April 23!!<br>Good food, games, and prizes. A place where only the cows know who wins, and they're not talking.",
    "Temporal Access Act:<br> Time travel remains legal for agricultural uses extending acceptable use to include: historical reenactment and “getting to the good part of the hike”. <br> !!!!!PARADOXES MUST BE REPORTED IN 48 HRS. NO EXCEPTIONS!!!!!",
    "$3,700 Bison Bucks Reward Offered for Information on: Delphine Quartz<br>Wanted for organizing an unscanctioned pie duel. Public disturbance escalated after a lemon meringue was thrown “with intent”.", 
    "As of February 24, please refrain from trading gossip for firewood at any county offices. <br>We no longer accept “thirdhand hearsay” as legal tender.",
    "March 20: Due to an incident involving jam, a raccoon, and a city council member, all pancake festivals are on hold. <br>Further syrup gatherings must be pre-approved. We apologize for the inconvenience",
    "TODAY: Lost & Found at the Capitol now includes<br> one boot(left), seventeen acorns, and what may be a haunted harmonica.<br>Claimants must pass a local knowledge and wizardry quiz.",
    "As of sunrise, gravity will be regionally optional.<br> The Department of Atmospheric Rooting recommends wearing weighted flannel and avoiding sarcastic thoughts near ravines. A public meeting will be held in a barn that doesn't technically exist. Bring your own thermos.",
    "Please DO NOT forget according to Municipal Code §47.12.9-b:<br> No person shall attempt to saddle, ride, or spiritually commune with a registered incorporeal steed on municipal land between 2:00 and 4:30am"
];
let current = 0;
const aImplement = document.getElementById("AnnouncementBox");

setInterval(() => {
    
    aImplement.classList.add("fade-out");

    setTimeout(() => {

        aImplement.innerHTML = announcementList[current];
        
        current++;
        if(current >= announcementList.length) {
            current = 0;
        }
        setTimeout(() =>{
            aImplement.classList.remove("fade-out");
        },50);
        aImplement.classList.remove("fade-out");
}, 1000);
    
    
}, 8000);

/* produces an alert when email feilds do not match*/
const form = document.getElementById("contactUs");
const email = document.getElementById("email");
const verifyEmail = document.getElementById("verifyEmail");

form.addEventListener("submit", ()=>{
    if(email.value !== verifyEmail.value){
        alert("Emails do not match. Please double-check input.")
        event.preventDefault()
    }
})