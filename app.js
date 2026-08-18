const items = [
    {
        name: "Black Backpack",
        cat: "Bags",
        loc: "Central Library",
        date: "May 12, 2026",
        type: "lost",
        img: "assets/backpack.png"
    },

    {
        name: "iPhone 13",
        cat: "Electronics",
        loc: "Canteen",
        date: "May 11, 2026",
        type: "lost",
        img: "assets/phone.png"
    },

    {
        name: "Brown Wallet",
        cat: "Wallets",
        loc: "Ground Floor",
        date: "May 10, 2026",
        type: "lost",
        img: "assets/wallet.png"
    },

    {
        name: "Blue Water Bottle",
        cat: "Other",
        loc: "Sports Complex",
        date: "May 9, 2026",
        type: "found",
        img: "assets/bottle.png"
    },

    {
        name: "Boat Earphones",
        cat: "Electronics",
        loc: "Block B",
        date: "May 8, 2026",
        type: "found",
        img: "assets/headphones.png"
    },

    {
        name: "House Keys",
        cat: "Keys",
        loc: "Parking Area",
        date: "May 8, 2026",
        type: "found",
        img: "assets/keys.png"
    }
];

function renderItems(list = items) {

    const grid = document.querySelector("#itemsGrid");

    if (!grid) return;

    grid.innerHTML = list.map((item, index) => {

        return `
        <article class="item-card">

            <div class="item-img">

                <span class="tag ${item.type}">
                    ${item.type === "lost" ? "Lost" : "Found"}
                </span>

                <img
                    src="${item.img}"
                    alt="${item.name}"
                >

            </div>

            <div class="item-body">

                <h3>${item.name}</h3>

                <div class="meta">
                    <span>📍 ${item.loc}</span>
                    <span>📅 ${item.date}</span>
                </div>

                <a
                    class="btn btn-primary btn-small card-btn"
                    href="item-details.html?id=${index}"
                >
                    View Details
                </a>

            </div>

        </article>
        `;

    }).join("");
}

function filterItems() {

    const search =
        document.querySelector("#searchItems")?.value.toLowerCase() || "";

    const category =
        document.querySelector("#catFilter")?.value || "all";

    const type =
        document.querySelector("#typeFilter")?.value || "all";

    const filtered = items.filter(item => {

        const matchesSearch =
            (item.name + item.cat + item.loc)
            .toLowerCase()
            .includes(search);

        const matchesCategory =
            category === "all" || item.cat === category;

        const matchesType =
            type === "all" || item.type === type;

        return matchesSearch &&
               matchesCategory &&
               matchesType;
    });

    renderItems(filtered);
}

document.addEventListener("DOMContentLoaded", () => {

    renderItems();

    document
        .querySelector("#searchItems")
        ?.addEventListener("input", filterItems);

    document
        .querySelector("#catFilter")
        ?.addEventListener("change", filterItems);

    document
        .querySelector("#typeFilter")
        ?.addEventListener("change", filterItems);

});