var continents = ["Asia", "Africa", "Europe", "North America", "South America"];

var countries = ["Bahamas", "Canada", "Germany", "Ghana", "Hungary", "Italy", "Spain", "United Kingdom", "United States"];

var posts = [
    {
        id: 1,
        user: "Leonie Kohler",
        postdate: "12/4/2011",
        thumb: "6592294487.jpg",
        title: "Calgary in the Snow",
        excerpt: "In December of 2011, I was lucky/unfortunate enough to have the opportunity to fly to chilly Calgary in Western Canada for a week-long conference."
    },
    {
        id: 3,
        user: "Frantisek Wichterlova",
        postdate: "9/3/2011",
        thumb: "6114904363.jpg",
        title: "Mountain Climbing",
        excerpt: "The highlight of our last trip to Canada was a climb up Sulpher Mountain just outside of Banff. I'd like to say that it was so difficult that we required crampons, pitons, and screamers but that would be stretching the truth for sure."
    },
    {
        id: 9,
        user: "Edward Francis",
        postdate: "3/19/2012",
        thumb: "5856697109.jpg",
        title: "Nova Scotia",
        excerpt: "The steamer Mongolia, belonging to the Peninsular and Oriental Company, built of iron, of two thousand eight hundred tons burden, and five hundred horse-power, was due at eleven o'clock a.m. on Wednesday, the 9th of October, at Suez."
    }
];

function outputContinents() {
    document.write('<ul class="list-group">');
    for (var i = 0; i < continents.length; i++) {
        document.write('<li class="list-group-item"><a href="#">' + continents[i] + '</a></li>');
    }
    document.write('</ul>');
}

function outputCountries() {
    document.write('<ul class="list-group">');
    for (var i = 0; i < countries.length; i++) {
        if (countries[i] === "Canada") {
            document.write('<li class="list-group-item active">' + countries[i] + '</li>');
        } else {
            document.write('<li class="list-group-item"><a href="#">' + countries[i] + '</a></li>');
        }
    }
    document.write('</ul>');
}

function outputPostRow(post) {
    document.write('<div class="row">');
    document.write('  <div class="col-md-2">');
    document.write('    <a href="#post-' + post.id + '"><img src="images/travel/' + post.thumb + '" alt="' + post.title + '" class="img-thumbnail"/></a>');
    document.write('  </div>');
    document.write('  <div class="col-md-10">');
    document.write('    <h2>' + post.title + '</h2>');
    document.write('    <div class="details">Posted by ' + post.user + '<span class="pull-right">' + post.postdate + '</span></div>');
    document.write('    <p class="excerpt">' + post.excerpt + '</p>');
    document.write('    <p><a href="#post-' + post.id + '" class="btn btn-primary btn-sm">Read more</a></p>');
    document.write('  </div>');
    document.write('</div>');
    document.write('<hr/>');
}

function outputPosts() {
    for (var i = 0; i < posts.length; i++) {
        outputPostRow(posts[i]);
    }
}

function outputPagination(totalPages, activePage) {
    document.write('<ul class="pagination">');
    document.write('<li><a href="#">&laquo;</a></li>');
    for (var p = 1; p <= totalPages; p++) {
        var cls = (p === activePage) ? ' class="active"' : '';
        document.write('<li' + cls + '><a href="#">' + p + '</a></li>');
    }
    document.write('<li><a href="#">&raquo;</a></li>');
    document.write('</ul>');
}
