import * as read from 'readline';
import * as filesys from 'fs';

let myReadline = read.createInterface({
  input: process.stdin,
  output: process.stdout
});

myReadline.question('username: ', async (n) => {
    myReadline.close();
    
    if (n === '') {
        console.log('you typed nothing =(');
        return;
    }

    try {
        let req = await fetch('https://api.github.com/users/' + n + '/repos');
        let data2: any = await req.json();
        
        if (data2.message) {
            console.log('error getting user: ' + data2.message);
            return;
        }

        let all_names = '';
        for (let i = 0; i < data2.length; i++) {
            let r = data2[i];
            all_names += r.name + '\n';
        }

        filesys.writeFileSync(n + '.txt', all_names);
        console.log('done! check ' + n + '.txt');

    } catch (errrr) {
        console.log('an error happened', errrr);
    }
});
