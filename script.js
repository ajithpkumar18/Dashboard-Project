function colorLetters(selector) {
	var colors = [
		"red",
		"blue",
		"red",
		"orange",
		"dark-blue",
		"light green",
		"orange",
		"purple",
		"green",
	];

	$(selector).each(function () {
		var text = $(this).text();
		var newHtml = "";

		for (var i = 0; i < text.length; i++) {
			var color = colors[i % colors.length];
			newHtml +=
				'<span style="color:' + color + '">' + text[i] + "</span>";
		}

		$(this).html(newHtml);
	});
}

function renderSidebar(data, type = "desktop") {
	const isMobile = type === "mobile";

	const $container = isMobile
		? $("#mobileSidebar")
		: $("#sidebarContainer nav");

	// clear old items
	isMobile
		? $container.find(".mobile-nav-item").remove()
		: $container.empty();

	data.forEach((item) => {
		let $el;

		if (isMobile) {
			$el = $(`
				<div class="mobile-nav-item ${item.active ? "active" : ""}">
					<i class="bi ${item.icon}"></i> ${item.label || ""}
				</div>
			`);
		} else {
			$el = $(`
				<div class="sidebar-icon ${item.active ? "active" : ""}">
					<i class="bi ${item.icon}"></i>
				</div>
			`);
		}

		$container.append($el);
	});
}

function renderStats(data) {
	const $row = $("#statsRow");

	data.forEach((item) => {
		const $card = $(`
      <div class="col-6 col-lg-2">
        <div class="stat-card">
          <div class="stat-icon-wrap ic-${item.colorClass}">
            <i class="bi ${item.icon}"></i>
          </div>
          <div class="stat-label">${item.label}</div>
          <div class="stat-value val-${item.colorClass}">${item.value}</div>
        </div>
      </div>
    `);

		$row.prepend($card);
	});
}

function capitalize(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderTodos(data) {
	const $container = $("#todo");
	$container.empty();

	data.forEach((item) => {
		const starClass = item.starred ? "bi-star-fill active" : "bi-star";

		const $todo = $(`
      <div class="todo-item">
        <i class="bi ${starClass} todo-star"></i>
        <div class="todo-info">
          <div class="todo-name">${item.name}</div>
          <div class="todo-meta">${item.meta}</div>
        </div>
        <span class="freq-badge freq-${item.freq}">
          ${capitalize(item.freq)}
        </span>
      </div>
    `);

		$container.append($todo);
	});
}

function renderMeetings(data) {
	const $container = $("#meetings");
	$container.empty();

	data.forEach((item) => {
		const starClass = item.starred ? "bi-star-fill active" : "bi-star";

		const $meeting = $(`
      		<div class="meeting-item">
				<div>
					<div class="meeting-name">${item.name}</div>
					<div class="meeting-time">
						<i class="bi bi-clock"></i> ${item.time}
					</div>
				</div>
				<div class="meeting-duration">
					<i class="bi bi-alarm"></i> ${item.duration}
				</div>
    		</div>
    `);

		$container.append($meeting);
	});
}

function renderOngoingProjects(data) {
	const $container = $("#OngoingProjects");
	$container.empty();

	data.forEach((item) => {
		let avatarsHtml = "";
		item.avatars.forEach((av, i) => {
			avatarsHtml += `
				<div class="av" style="margin-left:${i === 0 ? 0 : "-6px"}; background:${av.color}">
					${av.letter}
				</div>
			`;
		});

		const $project = $(`
			<div class="project-item">
				<div class="project-name">${item.name}</div>
				<div class="project-desc">${item.desc}</div>

				<div class="project-time">
					<i class="bi bi-clock text-muted"></i> ${item.time}
				</div>

				<div class="progress-label">
					<span>${item.status}</span>
					<span class="pct">${item.progress}%</span>
				</div>

				<div class="custom-progress">
					<div class="bar ${item.progress === 100 ? "complete" : ""}" 
						style="width:${item.progress}%"></div>
				</div>

				<div class="project-foot">
					<div class="avatar-stack">
						${avatarsHtml}
					</div>

					<div class="project-stats">
						<span><i class="bi bi-check2-square"></i> ${item.tasks} tasks</span>
						<span><i class="bi bi-activity"></i> ${item.activities} Activities</span>
					</div>
				</div>
			</div>
		`);

		$container.append($project);
	});
}

function renderTasksReview(data) {
	const $container = $("#TasksReview");
	$container.empty();

	data.forEach((item) => {
		const $review = $(`
			<div class="review-item">
				<div>
					<div class="review-name">${item.name}</div>
					<div class="review-meta">
						Submitted: ${item.submitted} &bull; To: ${item.to}
					</div>
				</div>
				<span class="status-badge status-${item.statusClass}">
					${item.statusText}
				</span>
			</div>
		`);

		$container.append($review);
	});
}

function renderFeed(data) {
	const $container = $(".feed-scroll");
	$container.empty();

	data.forEach((item) => {
		// Date separator
		if (item.type === "date") {
			$container.append(`
				<div class="feed-date-sep">${item.date}</div>
			`);
			return;
		}

		// Feed item
		const unreadHtml = item.unread
			? `<span class="unread-label ms-1">Unread</span>`
			: "";

		const dotHtml = item.unread
			? `<div class="feed-unread-dot"></div>`
			: "";

		const emojiHtml = item.emoji
			? `<div style="text-align:center;padding:6px 0 2px;">
					<div style="font-size:32px;">${item.emoji}</div>
			   </div>`
			: "";

		const $feed = $(`
			<div class="feed-item">
				<div class="feed-item-header">
					<div class="feed-item-title">
						${item.title} ${unreadHtml}
					</div>
					${dotHtml}
				</div>

				<div class="feed-item-body">${item.body}</div>
				<div class="feed-item-meta">${item.meta}</div>

				${emojiHtml}
			</div>
		`);

		$container.append($feed);
	});
}

function enableDragScroll(selector) {
	const $el = $(selector);
	const el = $el[0];

	let isDown = false;
	let startX;
	let scrollLeft;
	let hasDragged = false;

	$el.on("mousedown", function (e) {
		isDown = true;
		hasDragged = false;
		$el.addClass("dragging");
		startX = e.pageX;
		scrollLeft = el.scrollLeft;
	});

	$(document).on("mouseup.dragscroll", function () {
		if (!isDown) return;
		isDown = false;
		$el.removeClass("dragging");

		if (hasDragged) {
			// Snap to nearest card smoothly
			const cardWidth = $el.find(".event-card").outerWidth();
			const nearest = Math.round(el.scrollLeft / cardWidth) * cardWidth;
			el.scrollTo({ left: nearest, behavior: "smooth" });
		}
	});

	$el.on("mouseleave", function () {
		if (!isDown) return;
		isDown = false;
		$el.removeClass("dragging");

		const cardWidth = $el.find(".event-card").outerWidth();
		const nearest = Math.round(el.scrollLeft / cardWidth) * cardWidth;
		el.scrollTo({ left: nearest, behavior: "smooth" });
	});

	$el.on("mousemove", function (e) {
		if (!isDown) return;
		e.preventDefault();
		hasDragged = true;
		const dx = e.pageX - startX;
		el.scrollLeft = scrollLeft - dx; // raw scroll while dragging
	});

	$el.on("click", function (e) {
		if (hasDragged) e.stopPropagation();
	});

	$el.on("dragstart", function (e) {
		e.preventDefault();
	});
}

function animateStats() {
	$(".stat-value").each(function () {
		var $el = $(this);
		var target = parseInt($el.text(), 10);

		$({ count: 0 }).animate(
			{ count: target },
			{
				duration: 900,
				easing: "swing",
				step: function () {
					$el.text(Math.ceil(this.count));
				},
				complete: function () {
					$el.text(target);
				},
			},
		);
	});
}

$(function () {
	$.getJSON("data.json", function (res) {
		renderSidebar(res.sidebarData, "desktop");
		renderSidebar(res.sidebarData, "mobile");
		renderStats(res.statsData);
		animateStats();
		renderTodos(res.todoData);
		renderMeetings(res.meetingData);
		renderOngoingProjects(res.projectsData);
		renderTasksReview(res.reviewData);
		renderFeed(res.feedData);
	});
	// Mobile sidebar toggle
	$("#menuToggle").on("click", function () {
		$("#mobileSidebar").addClass("show");
		$("#sidebarOverlay").addClass("show");
	});
	$("#sidebarOverlay").on("click", function () {
		$("#mobileSidebar").removeClass("show");
		$("#sidebarOverlay").removeClass("show");
	});

	// Upcoming events scroll
	enableDragScroll(".event-cards");

	// Star toggle
	$(document).on("click", ".todo-star", function (e) {
		e.stopPropagation();
		$(this).toggleClass("active bi-star-fill bi-star");
	});

	// Feed tabs
	$(".feed-tab").on("click", function () {
		$(".feed-tab").removeClass("active");
		$(this).addClass("active");
	});

	// Mark all as read
	$(".mark-read-btn").on("click", function () {
		$(".feed-unread-dot").hide();
		$(".unread-label").hide();
		$(".badge-dot").text("0");
	});

	// Sidebar icon active state
	$(document).on("click", ".sidebar-icon, .mobile-nav-item", function () {
		$(".sidebar-icon, .mobile-nav-item").removeClass("active");
		$(this).addClass("active");
	});

	colorLetters("#coloredText");
});
