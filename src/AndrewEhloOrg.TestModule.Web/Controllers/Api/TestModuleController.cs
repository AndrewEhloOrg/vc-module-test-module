using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Permissions = AndrewEhloOrg.TestModule.Core.ModuleConstants.Security.Permissions;

namespace AndrewEhloOrg.TestModule.Web.Controllers.Api;

[Authorize]
[Route("api/test-module")]
public class TestModuleController : Controller
{
    // GET: api/test-module
    /// <summary>
    /// Get message
    /// </summary>
    /// <remarks>Return "Hello world!" message</remarks>
    [HttpGet]
    [Route("")]
    [Authorize(Permissions.Read)]
    public ActionResult<string> Get()
    {
        return Ok(new { result = "Hello world!" });
    }
}
