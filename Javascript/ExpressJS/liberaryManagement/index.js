const express = require('express');
const  {v4 : uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 8080;

app.use(express.urlencoded({extended: true}));

let allbooks = [];
let allMembers = [];

const allbooksFile = path.join(__dirname, "allbooks.json");
const allMembersFile = path.join(__dirname, "allMembers.json");

function readAllBooksFile() {
    let allBooksData = fs.readFileSync(allbooksFile, 'utf-8');
    allbooks = JSON.parse(allBooksData);   
}

function saveAllBooksFile() {
    fs.writeFileSync(allbooksFile, JSON.stringify(allbooks, null, 2));
}

function readAllMembersFile() {
    let allMembersData = fs.readFileSync(allMembersFile, 'utf-8');
    allMembers = JSON.parse(allMembersData);   
}

function saveAllMembersFile() {
    fs.writeFileSync(allMembersFile, JSON.stringify(allMembers, null, 2));
}

readAllBooksFile();
readAllMembersFile();


app.get("/allbooks", (req, res) => {
    res.send(allbooks);
})

app.get("/allmembers", (req, res) => {
    res.send(allMembers);
})

app.post("/addmember", (req, res) => {
    let {memberName} = req.body;
    let newMember = {
        member_id:  uuidv4(),
        member_name: memberName,
        books_issued_count: 0,
        books: []
    }
    allMembers.push(newMember);
    res.send("new member added successfully");
    saveAllMembersFile();
})

app.post("/deletemember", (req, res) => {
    readAllMembersFile();
    let {userid} = req.body; 
    let newMembersArray = [];
    let i = -1;
    let isMemberFound = false;
    let isBookIssue = false;
    // for allbooks.json
    for(i = 0; i < allMembers.length; i++) {
        if(allMembers[i].member_id != userid) {
            newMembersArray.push(allMembers[i]);
        }
        else if(allMembers[i].member_id == userid) {
            isMemberFound = true;
            if(allMembers[i].books_issued_count > 0) {
                isBookIssue = true;
                break;
            }
        }
    }
    if(isMemberFound && !isBookIssue) {
        res.send("Member Deleted Successfully");
        allMembers = newMembersArray;
        saveAllMembersFile();
    }
    else if(!isMemberFound) {
        res.send("Member Not Found");
    }
    else if(isBookIssue) {
        res.send("Member can't delete, the member have not return the book");
    }
});

app.post("/issuebook", (req, res) => {
    readAllBooksFile();
    let {userid, bookid} = req.body;
    let isbookFound = false;
    let isMemberFound = false;
    let inStock = false;
    let i;
    for(i = 0; i < allbooks.length; i++) {
        if(allbooks[i].book_id == bookid) {
            isbookFound = true;
            if(allbooks[i].stock_left > 0) {
                inStock = true;
            }
            for(let j = 0; j < allbooks[i].issued_to_members.length; j++) {
                if(allbooks[i].issued_to_members[j] == userid) {
                    isMemberFound = true;
                    break;
                }
            }
        }
    }
    let isMemberFoundInAllMember = false;
    for(let i = 0; i < allMembers.length; i++) {
        if(allMembers[i].member_id == userid) {
            isMemberFoundInAllMember = true;
            break;
        }
    }
    
    if(inStock && !isMemberFound && isbookFound && isMemberFoundInAllMember) {
        for(i = 0; i < allbooks.length; i++) {
            if(allbooks[i].book_id == bookid) {
                allbooks[i].issued_to_members.push(userid);
                allbooks[i].stock_left = Math.max(0, allbooks[i].stock_left-1);
                saveAllBooksFile();
                break;
            }
        }
        res.send("Book has been issued Successfully");
        for(let i = 0; i < allMembers.length; i++) {
            if(allMembers[i].member_id == userid) {
                allMembers[i].books_issued_count = allMembers[i].books_issued_count+1;
                allMembers[i].books.push({book_id : bookid, days_issued : 1});
                saveAllMembersFile();
                saveAllBooksFile();
                break;
            }
        }
    }
    if(isMemberFoundInAllMember) {
        if(isbookFound) {
            if(!isMemberFound) {
                if(inStock) {
                    res.send("Book issued successfully");
                }
                else {
                    res.send("Book is out of stock");
                }
            }
            else {
                res.send("You have already issued this book");
            }
        }
        else {
            res.send("Book not found");
        }
    }
    else {
        res.send("Member doesn't exist");
    }
});

app.post("/returnbook", (req, res) => {
    let { bookid, userid } = req.body;
    let isbookFound = false;
    let isUserExist = false;
    let i;
    for(i = 0; i < allMembers.length; i++) {
        if(allMembers[i].member_id == userid) {
            isUserExist = true;
            for(let j = 0; j < allMembers[i].books.length; j++) {
                if(allMembers[i].books[j].book_id == bookid) {
                    isbookFound = true;
                    allMembers[i].books_issued_count = Math.max(0, allMembers[i].books_issued_count-1);
                    allMembers[i].books = allMembers[i].books.filter(i=> i.book_id != bookid);
                    break;
                }
            }
        }
    }

    if(isbookFound && isUserExist) {
        for(i = 0; i < allbooks.length; i++) {
            if(allbooks[i].book_id == bookid) {
                allbooks[i].stock_left = allbooks[i].stock_left + 1;
                allbooks[i].issued_to_members = allbooks[i].issued_to_members.filter(i => i!=userid);
                break;
            }
        }
        res.send("you returned the book successfully");
        saveAllBooksFile();
        saveAllMembersFile();
    }
    if(!isbookFound && !isUserExist) {
        res.send("book and User not found");
    }
    else if(!isbookFound && isUserExist) {
        res.send("book not found");
    }
    else if(isbookFound && !isUserExist) {
        res.send("User not found");
    }

})

app.listen(port, () => {
    console.log(`server is listening at ${port}`);
})
