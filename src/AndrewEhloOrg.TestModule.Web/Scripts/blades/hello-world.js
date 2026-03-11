angular.module('AndrewEhloOrg.TestModule')
    .controller('AndrewEhloOrg.TestModule.helloWorldController', ['$scope', 'AndrewEhloOrg.TestModule.webApi', function ($scope, api) {
        var blade = $scope.blade;
        blade.title = 'TestModule';

        blade.refresh = function () {
            api.get(function (data) {
                blade.title = 'TestModule.blades.hello-world.title';
                blade.data = data.result;
                blade.isLoading = false;
            });
        };

        blade.refresh();
    }]);
