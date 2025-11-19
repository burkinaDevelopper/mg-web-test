export const DataImages = {
    getData() {
        return[
            { id: 1, title: "Villa Clubhouse", image: "/images/1.jpg" },
            { id: 2, title: "Moderne Tour", image: "/images/2.jpg" },
            { id: 3, title: "Maison Résidentielle", image: "/images/3.jpg" },
            { id: 4, title: "Maison Résidentielle", image: "/images/4.jpg" },
            { id: 5, title: "Maison Résidentielle", image: "/images/5.jpg" },
            { id: 6, title: "Maison Résidentielle", image: "/images/6.jpg" },
            { id: 7, title: "Maison Résidentielle", image: "/images/7.jpg" },
            { id: 8, title: "Maison Résidentielle", image: "/images/8.jpg" },
            { id: 9, title: "Maison Résidentielle", image: "/images/9.jpg" }
        ];
    },

    getImages() {
        return Promise.resolve(this.getData());
    }
};