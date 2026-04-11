# Stage 1 - SDK Image
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY BookmarkVault.API/BookmarkVault.API.csproj BookmarkVault.API/
COPY BookmarkVault.Core/BookmarkVault.Core.csproj BookmarkVault.Core/

RUN dotnet restore BookmarkVault.API/BookmarkVault.API.csproj

COPY . .

RUN dotnet publish BookmarkVault.API/BookmarkVault.API.csproj -c Release -o /published

# Stage-2
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /published .
RUN mkdir -p /app/data

ENTRYPOINT [ "dotnet",  "BookmarkVault.API.dll"]