//bài 1 :
function checkBorrowRequest(deviceName, quantity,availableStock){
    if(quantity<=0){
        console.log(" yêu cầu không hợp lệ")
    }
    else if(quantity>availableStock){
        console.log(` yêu cầu từ chối , thiết bị không dủ ${deviceName}`)
    }
    else{
        console.log(` đã duyệt mượn ${quantity} ${deviceName}`)
    }
}
checkBorrowRequest("Arduino", 5, 2);
checkBorrowRequest("Sensor", -1, 10);
checkBorrowRequest("Raspberry Pi", 2, 5);

//bài 2 :
const workHours = [2, 4, 0, 5, 3, 6, 2]
function calculateWorkHours(hours){
    let totalHours = 0
    for(let i=0 ;i< hours.length;i++){
        totalHours+=hours[i]
        if(hours[i]>=5){
            console.log(`ngày thứ ${i+1}làm việc rất năng suất`)
        }
    }
    console.log(`tổng số giờ làm trong tuần ${totalHours} giờ`)
}
calculateWorkHours(workHours)

//bài 3 :
const projects = [
 { id: 1, name: "smart home", status: "completed" },
 { id: 2, name: "auto watering", status: "in-progress" },
 { id: 3, name: "weather station", status: "planned" },
 { id: 4, name: "leetcode clone platform", status: "in-progress" },
 { id: 5, name: "excode landing page", status: "completed" },
 { id: 6, name: "custom mechanical keyboard", status: "planned" },
 { id: 7, name: "ai face recognition", status: "in-progress" },
 { id: 8, name: "smart traffic light", status: "completed" }
];

function convertProjectNameToUppercase(project) {

    const newProjects = project.map(function(project) {

        return {
            id: project.id,
            name: project.name.toUpperCase(),
            status: project.status
        };

    });

    return newProjects;
}

function getInProgressProjects(project) {

    const onGoingProjects = project.filter(function(project) {

        return project.status === "in-progress";

    });

    return onGoingProjects;
}


const upperCaseProjects = convertProjectNameToUppercase(projects);
console.log("Project names in uppercase:");
console.log(upperCaseProjects);

const inProgressProjects = getInProgressProjects(projects);
console.log("Projects in progress:");
console.log(inProgressProjects);

//bài 4:
const examResults = [
 { skill: "Git/GitHub", score: 8.0 },
 { skill: "HTML/CSS", score: 9.0 },
 { skill: "JavaScript", score: 7.5 },
 { skill: "ReactJS", score: 8.5 },
 { skill: "NodeJS", score: 7.0 },
 { skill: "Docker", score: 6.5 },
 { skill: "Python", score: 8.0 },
 { skill: "Machine Learning", score: 7.5 }
];

const averageScore =
    examResults.reduce((sum, item) => sum + item.score, 0) / examResults.length;

console.log("Điểm trung bình:", averageScore.toFixed(1));

//bài 5:
const candidates = [
 { name: "An", skills: ["C++", "Python"], role: "AI" },
 { name: "Binh", skills: ["HTML", "CSS", "JavaScript"], role: "Frontend" },
 { name: "Chau", skills: ["NodeJS", "MongoDB"], role: "Backend" },
 { name: "Dung", skills: ["Python", "TensorFlow"], role: "AI" },
 { name: "Trung", skills: ["HTML", "CSS", "ReactJS"], role: "Frontend" },
 { name: "Tho", skills: ["NodeJS", "Express", "Docker"], role: "Backend" },
 { name: "Hai", skills: ["Figma", "UI/UX"], role: "Design" },
 { name: "Linh", skills: ["Python", "Pandas", "Scikit-Learn"], role: "Data Science" }
];

const buildWebTeam = (candidates) => {

    const webTeamMembers = candidates.filter((candidate) => {
        return candidate.role === "Frontend" || candidate.role === "Backend";
    });

    const welcomeMessages = webTeamMembers.map((member) => {
        return "Chào " + member.name + ", mời bạn vào team Web!";
    });

    return welcomeMessages;
};

const webTeamInvitationList = buildWebTeam(candidates);

console.log(webTeamInvitationList);