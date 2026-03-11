// Call this to register your module to main application
var moduleName = 'AndrewEhloOrg.TestModule';

if (AppDependencies !== undefined) {
    AppDependencies.push(moduleName);
}

angular.module(moduleName, [])
    .config(['$stateProvider',
        function ($stateProvider) {
            $stateProvider
                .state('workspace.TestModuleState', {
                    url: '/test-module',
                    templateUrl: '$(Platform)/Scripts/common/templates/home.tpl.html',
                    controller: [
                        'platformWebApp.bladeNavigationService',
                        function (bladeNavigationService) {
                            var newBlade = {
                                id: 'blade1',
                                controller: 'AndrewEhloOrg.TestModule.helloWorldController',
                                template: 'Modules/$(AndrewEhloOrg.TestModule)/Scripts/blades/hello-world.html',
                                isClosingDisabled: true,
                            };
                            bladeNavigationService.showBlade(newBlade);
                        }
                    ]
                });
        }
    ])
    .run(['platformWebApp.mainMenuService', '$state',
        function (mainMenuService, $state) {
            //Register module in main menu
            var menuItem = {
                path: 'browse/test-module',
                icon: 'fa fa-cube',
                title: 'TestModule',
                priority: 100,
                action: function () { $state.go('workspace.TestModuleState'); },
                permission: 'test-module:access',
            };
            mainMenuService.addMenuItem(menuItem);
        }
    ]);
