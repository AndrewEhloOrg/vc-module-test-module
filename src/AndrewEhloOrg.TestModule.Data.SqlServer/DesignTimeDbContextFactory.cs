using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using AndrewEhloOrg.TestModule.Data.Repositories;

namespace AndrewEhloOrg.TestModule.Data.SqlServer;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<TestModuleDbContext>
{
    public TestModuleDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<TestModuleDbContext>();
        var connectionString = args.Length != 0 ? args[0] : "Server=(local);User=virto;Password=virto;Database=VirtoCommerce3;";

        builder.UseSqlServer(
            connectionString,
            options => options.MigrationsAssembly(typeof(SqlServerDataAssemblyMarker).Assembly.GetName().Name));

        return new TestModuleDbContext(builder.Options);
    }
}
