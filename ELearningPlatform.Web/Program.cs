using ELearningPlatform.Web.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRouting(options => {
    options.LowercaseUrls = true;
    options.AppendTrailingSlash = true;
});

builder.Services.AddRazorPages(options => {
    options.Conventions.AddPageRoute("/Auth/Login", "");
});

// Session for auth
builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession(options => {
    options.IdleTimeout = TimeSpan.FromHours(8);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
    options.Cookie.Name = ".ELearn.Session";
});

// HttpClient to call the API project (ignores self-signed dev cert)
builder.Services.AddHttpClient("ELearnAPI", client => {
    client.BaseAddress = new Uri(
        builder.Configuration["ApiSettings:BaseUrl"]
        ?? "https://127.0.0.1:7119/");
    client.DefaultRequestHeaders.Add("Accept", "application/json");
}).ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler {
    ServerCertificateCustomValidationCallback =
        HttpClientHandler.DangerousAcceptAnyServerCertificateValidator
});

builder.Services.AddScoped<ApiService>();
builder.Services.AddHttpContextAccessor();

var app = builder.Build();

app.UseStaticFiles();
app.UseRouting();
app.UseSession();

// ── API Proxy: forward /api/{**path} to the backend API ──
app.Map("/api/{**path}", async (HttpContext ctx, IHttpClientFactory factory) =>
{
    var http = factory.CreateClient("ELearnAPI");
    var path = ctx.Request.Path.Value;          // e.g. /api/courses
    var qs   = ctx.Request.QueryString.Value;   // e.g. ?id=1

    var targetUrl = $"{path}{qs}";

    // Build the forwarding request
    var request = new HttpRequestMessage
    {
        Method     = new HttpMethod(ctx.Request.Method),
        RequestUri = new Uri(targetUrl, UriKind.Relative)
    };

    // Forward body for POST/PUT
    if (ctx.Request.ContentLength > 0 || ctx.Request.ContentType != null)
    {
        request.Content = new StreamContent(ctx.Request.Body);
        if (ctx.Request.ContentType != null)
            request.Content.Headers.ContentType =
                new System.Net.Http.Headers.MediaTypeHeaderValue(ctx.Request.ContentType);
    }

    var response = await http.SendAsync(request);
    ctx.Response.StatusCode = (int)response.StatusCode;
    ctx.Response.ContentType = response.Content.Headers.ContentType?.ToString() ?? "application/json";
    await response.Content.CopyToAsync(ctx.Response.Body);
});

app.MapRazorPages();
app.Run();
