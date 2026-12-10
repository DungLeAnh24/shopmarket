# Tạo realm "shop" trong Keycloak dev (chạy lại nhiều lần an toàn).
# Dùng: .\setup-realm.ps1   (đọc KC_ADMIN / KC_ADMIN_PASSWORD từ ..\.env)
param([string]$Base = "http://localhost:8180", [string]$DevPassword = "Shop@123")
$ErrorActionPreference = "Stop"
$env_ = @{}
Get-Content "$PSScriptRoot\..\.env" | ? { $_ -match '^\s*[^#=]+=' } | % { $k,$v = $_ -split '=',2; $env_[$k.Trim()] = $v.Trim() }

$tok = (Invoke-RestMethod "$Base/realms/master/protocol/openid-connect/token" -Method Post -Body @{
    grant_type="password"; client_id="admin-cli"; username=$env_.KC_ADMIN; password=$env_.KC_ADMIN_PASSWORD }).access_token
$h = @{ Authorization = "Bearer $tok" }
function Api($method, $path, $body) {
    $p = @{ Uri="$Base/admin/realms$path"; Method=$method; Headers=$h; ContentType="application/json" }
    if ($body) { $p.Body = (ConvertTo-Json -InputObject $body -Depth 6) }
    Invoke-RestMethod @p
}
function Exists($path) { try { $null = Api Get $path; $true } catch { $false } }

if (-not (Exists "/shop")) {
    Api Post "" @{ realm="shop"; enabled=$true; registrationAllowed=$true; loginWithEmailAllowed=$true }
    "realm shop: created"
}
foreach ($r in "BUYER","SELLER","ADMIN") {
    if (-not (Exists "/shop/roles/$r")) { Api Post "/shop/roles" @{ name=$r }; "role ${r}: created" }
}
# Mọi user mới tự đăng ký sẽ có role BUYER
Api Put "/shop" @{ realm="shop"; defaultRole=@{ name="default-roles-shop" } } | Out-Null
$defId = (Api Get "/shop/roles/default-roles-shop").id
$buyer = Api Get "/shop/roles/BUYER"
try { Api Post "/shop/roles-by-id/$defId/composites" @($buyer) | Out-Null } catch {}

$clients = Api Get "/shop/clients?clientId=shop-web"
if (-not $clients) {
    Api Post "/shop/clients" @{
        clientId="shop-web"; publicClient=$true; standardFlowEnabled=$true; directAccessGrantsEnabled=$true
        redirectUris=@("http://localhost:4200/*"); webOrigins=@("http://localhost:4200")
        attributes=@{ "pkce.code.challenge.method"="S256"; "post.logout.redirect.uris"="http://localhost:4200/*" } }
    "client shop-web: created"
}
$users = @(
    @{ u="buyer1";  roles=@("BUYER") },
    @{ u="seller1"; roles=@("BUYER","SELLER") },
    @{ u="admin1";  roles=@("BUYER","SELLER","ADMIN") })
foreach ($x in $users) {
    if (-not (Api Get "/shop/users?username=$($x.u)&exact=true")) {
        Api Post "/shop/users" @{ username=$x.u; email="$($x.u)@example.com"; firstName=$x.u; lastName="Dev"; enabled=$true; emailVerified=$true
            credentials=@(@{ type="password"; value=$DevPassword; temporary=$false }) }
        "user $($x.u) created"
    }
    $id = @(Api Get "/shop/users?username=$($x.u)&exact=true")[0].id
    $roles = @($x.roles | % { Api Get "/shop/roles/$_" })
    Api Post "/shop/users/$id/role-mappings/realm" $roles | Out-Null
}
"done"