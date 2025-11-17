import { Bytes, store } from "@graphprotocol/graph-ts";
import { ethereum } from "@graphprotocol/graph-ts";
import {
  ItemDelisted,
  ItemListed,
  ItemMetadataUpdated,
  ItemPriceUpdated,
  ItemSold,
  NFTApproved,
  NFTRemoved,
} from "../generated/NietzschessNFTMarketplace/NietzschessNFTMarketplace";
import {
  ApprovedNFT,
  User,
  HistoricalListing,
  ActiveListing,
} from "../generated/schema";

// Helper function to create a unique ID for a listed item (composite key)
function createListingId(nftContract: Bytes, tokenId: string): string {
  return nftContract.toHexString() + "-" + tokenId;
}

// Helper function to get or create a user
function getOrCreateUser(address: Bytes): User {
  let user = User.load(address);
  if (!user) {
    user = new User(address);
    user.save();
  }
  return user;
}

// Helper function to create event ID
function createEventId(event: ethereum.Event): string {
  return event.transaction.hash.toHexString() + "-" + event.logIndex.toString();
}

export function handleItemListed(event: ItemListed): void {
  const listingId = createEventId(event);
  const activeListingId = createListingId(
    event.params.nftContract,
    event.params.tokenId.toString()
  );

  let seller = getOrCreateUser(event.params.seller);

  // Create listing with unique event ID
  let listing = new HistoricalListing(listingId);
  listing.nftContract = event.params.nftContract;
  listing.tokenId = event.params.tokenId;
  listing.seller = seller.id;
  listing.price = event.params.price;
  listing.metadata = event.params.metadata;
  listing.listedAt = event.block.timestamp;
  listing.updatedAt = event.block.timestamp;
  listing.outcome = "ACTIVE";
  listing.closedAt = null;
  listing.buyer = null;
  listing.save();

  // Create or update ActiveListing pointer
  let activeListing = new ActiveListing(activeListingId);
  activeListing.listing = listingId;
  activeListing.save();
}

export function handleItemDelisted(event: ItemDelisted): void {
  const activeListingId = createListingId(
    event.params.nftContract,
    event.params.tokenId.toString()
  );

  let activeListing = ActiveListing.load(activeListingId);

  if (activeListing) {
    let listing = HistoricalListing.load(activeListing.listing);

    if (listing && listing.outcome == "ACTIVE") {
      listing.outcome = "DELISTED";
      listing.closedAt = event.block.timestamp;
      listing.save();
    }

    // Remove the active listing pointer
    store.remove("ActiveListing", activeListingId);
  }
}

export function handleItemSold(event: ItemSold): void {
  const activeListingId = createListingId(
    event.params.nftContract,
    event.params.tokenId.toString()
  );

  let buyer = getOrCreateUser(event.params.buyer);
  let activeListing = ActiveListing.load(activeListingId);

  if (activeListing) {
    let listing = HistoricalListing.load(activeListing.listing);

    if (listing && listing.outcome == "ACTIVE") {
      listing.outcome = "SOLD";
      listing.closedAt = event.block.timestamp;
      listing.buyer = buyer.id;
      listing.save();
    }

    // Remove the active listing pointer
    store.remove("ActiveListing", activeListingId);
  }
}

export function handleItemPriceUpdated(event: ItemPriceUpdated): void {
  const activeListingId = createListingId(
    event.params.nftContract,
    event.params.tokenId.toString()
  );

  let activeListing = ActiveListing.load(activeListingId);

  if (activeListing) {
    let listing = HistoricalListing.load(activeListing.listing);

    if (listing && listing.outcome == "ACTIVE") {
      listing.price = event.params.newPrice;
      listing.updatedAt = event.block.timestamp;
      listing.save();
    }
  }
}

export function handleItemMetadataUpdated(event: ItemMetadataUpdated): void {
  const activeListingId = createListingId(
    event.params.nftContract,
    event.params.tokenId.toString()
  );

  let activeListing = ActiveListing.load(activeListingId);

  if (activeListing) {
    let listing = HistoricalListing.load(activeListing.listing);

    if (listing && listing.outcome == "ACTIVE") {
      listing.metadata = event.params.newMetadata;
      listing.updatedAt = event.block.timestamp;
      listing.save();
    }
  }
}

export function handleNFTApproved(event: NFTApproved): void {
  const nftContract = event.params.nftContract;
  let approvedNFT = ApprovedNFT.load(nftContract);

  if (!approvedNFT) {
    approvedNFT = new ApprovedNFT(nftContract);
  }

  approvedNFT.approvedAt = event.block.timestamp;
  approvedNFT.removedAt = null;

  approvedNFT.save();
}

export function handleNFTRemoved(event: NFTRemoved): void {
  const nftContract = event.params.nftContract;
  let approvedNFT = ApprovedNFT.load(nftContract);

  if (approvedNFT) {
    approvedNFT.removedAt = event.block.timestamp;
    approvedNFT.save();
  }
}
