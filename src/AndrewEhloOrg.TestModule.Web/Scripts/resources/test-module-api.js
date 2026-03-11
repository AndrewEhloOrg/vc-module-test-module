angular.module('AndrewEhloOrg.TestModule')
    .factory('AndrewEhloOrg.TestModule.webApi', ['$resource', function ($resource) {
        return $resource('api/test-module');
    }]);
