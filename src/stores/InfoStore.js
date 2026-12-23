import { defineStore } from "pinia";


const useInfoStore = defineStore('infoStore', {
    state: () => ({
        blocks: [
            {name: 'Info', fields: [
                {key: 'Age', value: '21'},
                {key: 'Sex', value: 'Male'},
                {key: 'Study', value: 'Master\'s student, AITU'},
            ]},
            {name: 'Skills', fields: [
                {key: 'Stack', value: 'React, .NET, Vue3'},
                {key: 'Social', value: 'Communication, Cheerful, Humour'},
                {key: 'Hobbies', value: 'Videogames, Anime, Duolingo'},
            ]},
            {name: 'Status', fields: [
                {key: 'hasGirlfriend', value: 'True;'},
                {key: 'isWorking', value: 'True;'},
                {key: 'isKazakh', value: 'True;'},
                {key: 'isSniperMonkey', value: 'True;'},
            ]},
            {name: 'Favourites', fields: [
                {key: 'Band', value: 'Red Hot Chili Peppers'},
                {key: 'Games', value: ' Zero Escape & AI:The Somnium Files'},
                {key: 'Anime', value: 'You\'re Under Arrest & Evangelion'},
            ]},
            {name: 'Language-Knowing', fields: [
                {key: 'English', value: 'C1'},
                {key: 'Slovak & Japanese', value: 'B1 & N4'},
                {key: 'Kazakh & Russian', value: 'Native'},
            ]},
        ]
    })
})

export default useInfoStore