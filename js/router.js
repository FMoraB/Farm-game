const routes = [
	{
		path: "/",
		component:WelcomeInterface,
	},
    { path: '/gameScript', component: GameScript  },
	{ path: '/settings', component: Settings  },
	{ path: '/log', component: Log  }
];

const router = VueRouter.createRouter({
	history: VueRouter.createWebHashHistory(),
	routes,
});

app.use(router);
